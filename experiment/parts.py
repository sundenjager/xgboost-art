# Runs the six lab cells in order and records their real printed output -> ../src/labcode.json
import sys, io, json, contextlib
CELLS = [
"""import pandas as pd
df = pd.read_csv('WA_Fn-UseC_-Telco-Customer-Churn.csv')
print(df.shape)
print(list(df.columns))
print(df['Churn'].value_counts())
print(df[['customerID','tenure','Contract','MonthlyCharges','Churn']].head())""",
"""from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.impute import SimpleImputer
df['TotalCharges'] = pd.to_numeric(df['TotalCharges'], errors='coerce')
print('Missing TotalCharges:', df['TotalCharges'].isna().sum())
y = (df['Churn'] == 'Yes').astype(int)
X = df.drop(columns=['Churn', 'customerID'])
num = X.select_dtypes(include='number').columns.tolist()
cat = X.select_dtypes(exclude='number').columns.tolist()
pre = ColumnTransformer([('num', SimpleImputer(strategy='median'), num),
                         ('cat', OneHotEncoder(handle_unknown='ignore'), cat)])
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)
print('Numeric:', num)
print('Categorical:', len(cat), 'columns -> one-hot')
print('Train:', Xtr.shape, '| Test:', Xte.shape)""",
"""from sklearn.pipeline import Pipeline
from xgboost import XGBClassifier
model = XGBClassifier(n_estimators=300, learning_rate=0.05, max_depth=4,
                      subsample=0.8, colsample_bytree=0.8, reg_lambda=1.0,
                      eval_metric='logloss', random_state=42)
pipe = Pipeline([('pre', pre), ('model', model)])
pipe.fit(Xtr, ytr)
print('Trained', model.n_estimators, 'trees, max_depth =', model.max_depth)""",
"""from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score, confusion_matrix
pred = pipe.predict(Xte); proba = pipe.predict_proba(Xte)[:, 1]
print(f'Accuracy : {accuracy_score(yte, pred):.3f}')
print(f'Precision: {precision_score(yte, pred):.3f}')
print(f'Recall   : {recall_score(yte, pred):.3f}')
print(f'F1-score : {f1_score(yte, pred):.3f}')
print(f'ROC AUC  : {roc_auc_score(yte, proba):.3f}')
print('Confusion matrix:', confusion_matrix(yte, pred).tolist())""",
"""names = pipe.named_steps['pre'].get_feature_names_out()
imp = pipe.named_steps['model'].feature_importances_
for n, v in sorted(zip(names, imp), key=lambda t: -t[1])[:8]:
    print(f'{n.split("__")[-1]:<40} {v:.3f}')""",
"""sample = Xte.iloc[[0]]
print(sample[['Contract', 'tenure', 'InternetService', 'PaymentMethod', 'TechSupport']].to_string(index=False))
print('P(churn) =', round(pipe.predict_proba(sample)[0, 1], 3))
print('Prediction:', 'Churn YES' if pipe.predict(sample)[0] else 'Churn NO')
print('Actual    :', 'Churn YES' if yte.iloc[0] else 'Churn NO')"""]
import os; os.chdir(os.path.dirname(sys.argv[1]))
g = {}; res = []
for c in CELLS:
    b = io.StringIO()
    with contextlib.redirect_stdout(b): exec(c, g)
    res.append(dict(code=c.replace("\n", "\n"), out=b.getvalue().rstrip()))
json.dump(res, open('/home/claude/xgboost-art/src/labcode.json', 'w'), ensure_ascii=False, indent=1)
for r in res: print(r['out'], '\n---')
