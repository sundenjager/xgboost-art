# Reproduces the numbers shown in the presentation (Scene 08). Usage: python xgboost_experiment.py path/to/WA_Fn-UseC_-Telco-Customer-Churn.csv
import sys, json, numpy as np, pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix, roc_auc_score
from xgboost import XGBClassifier
df = pd.read_csv(sys.argv[1])
raw_shape = df.shape
df['TotalCharges'] = pd.to_numeric(df['TotalCharges'], errors='coerce')
n_missing = int(df['TotalCharges'].isna().sum())
y = (df['Churn'] == 'Yes').astype(int)
X = df.drop(columns=['Churn', 'customerID'])
num = X.select_dtypes(include='number').columns.tolist(); cat = X.select_dtypes(exclude='number').columns.tolist()
pre = ColumnTransformer([('num', SimpleImputer(strategy='median'), num), ('cat', OneHotEncoder(handle_unknown='ignore'), cat)])
PARAMS = dict(n_estimators=300, learning_rate=0.05, max_depth=4, subsample=0.8, colsample_bytree=0.8, reg_lambda=1.0, eval_metric='logloss', random_state=42)
pipe = Pipeline([('pre', pre), ('model', XGBClassifier(**PARAMS))])
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)
pipe.fit(Xtr, ytr)
pred = pipe.predict(Xte); proba = pipe.predict_proba(Xte)[:, 1]
tn, fp, fn, tp = confusion_matrix(yte, pred).ravel()
names = pipe.named_steps['pre'].get_feature_names_out()
imp = pipe.named_steps['model'].feature_importances_
top = sorted(zip(names, imp), key=lambda t: -t[1])[:8]
cols = ['gender','SeniorCitizen','tenure','Contract','InternetService','MonthlyCharges']
out = dict(
 rows=raw_shape[0], cols=raw_shape[1], churn_yes=int(y.sum()), churn_no=int((1-y).sum()), n_missing=n_missing,
 n_train=len(Xtr), n_test=len(Xte), params=PARAMS,
 preview=df[['customerID']+cols+['Churn']].head(5).astype(str).values.tolist(), preview_cols=['customerID']+cols+['Churn'],
 metrics=dict(accuracy=accuracy_score(yte,pred), precision=precision_score(yte,pred), recall=recall_score(yte,pred), f1=f1_score(yte,pred), auc=roc_auc_score(yte,proba)),
 cm=[[int(tn),int(fp)],[int(fn),int(tp)]],
 importance=[[n.split('__')[-1], float(v)] for n, v in top])
# real test-set examples (model output on unseen customers)
ex = Xte.copy(); ex['p'] = proba; ex['actual'] = yte.values; ex['pred'] = pred
cand = ex[(ex.Contract=='Month-to-month')&(ex.tenure<12)&(ex.InternetService=='Fiber optic')&(ex.PaymentMethod=='Electronic check')&(ex.TechSupport=='No')]
sel = pd.concat([cand.head(1), ex[ex.Contract=='Two year'].head(1), ex[(ex.Contract=='One year')].head(1), ex[(ex.Contract=='Month-to-month')&(ex.pred!=ex.actual)].head(1)])
out['examples'] = [dict(contract=r.Contract, tenure=int(r.tenure), internet=r.InternetService, payment=r.PaymentMethod, support=r.TechSupport, monthly=float(r.MonthlyCharges), p=float(r.p), pred=int(r.pred), actual=int(r.actual)) for r in sel.itertuples()]
out['columns'] = list(df.columns)
b = pipe.named_steps['model'].get_booster()
cfg = json.loads(b.save_config()); base = float(str(cfg['learner']['learner_model_param']['base_score']).strip('[]'))
def conv(n, ch=None):
    if 'leaf' in n: return round(n['leaf'], 5)
    c = {k['nodeid']: k for k in n['children']}
    return [int(n['split'][1:]), round(n['split_condition'], 5), conv(c[n['yes']]), conv(c[n['no']]), 1 if n['missing'] == n['yes'] else 0]
trees = [conv(json.loads(t)) for t in b.get_dump(dump_format='json')]
cats = {c: list(pipe.named_steps['pre'].named_transformers_['cat'].categories_[i]) for i, c in enumerate(cat)}
defaults = {c: X[c].mode()[0] for c in cat}; defaults.update({c: float(X[c].median()) for c in num})
fx = Xte.head(30)
json.dump(dict(names=list(names), base=base, trees=trees, cats=cats, defaults=defaults, fixture=[dict(row=r._asdict() if False else {k: (v.item() if hasattr(v,'item') else v) for k, v in zip(fx.columns, r)}, p=float(p)) for r, p in zip(fx.itertuples(index=False), proba[:30])]), open('model.json','w'))
json.dump(out, open('results.json','w'), indent=1)
m = out['metrics']
print(f"Dataset: {out['rows']} rows x {out['cols']} columns")
print(f"Missing TotalCharges: {out['n_missing']} -> median")
print(f"Train: {out['n_train']} | Test: {out['n_test']}")
for k, n in [('accuracy','Accuracy '),('precision','Precision'),('recall','Recall   '),('f1','F1-score '),('auc','ROC AUC  ')]: print(f"{n}: {m[k]:.3f}")
print('Confusion matrix:', out['cm'])
print('Top features:', ', '.join(n for n, _ in out['importance'][:3]))
