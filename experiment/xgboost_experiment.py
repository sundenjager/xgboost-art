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
json.dump(out, open('results.json','w'), indent=1)
print(json.dumps({k:out[k] for k in ['rows','cols','churn_yes','n_missing','metrics','cm','importance','examples']}, indent=1))
