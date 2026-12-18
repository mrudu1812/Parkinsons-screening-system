import json
import warnings
import joblib
import numpy as np
import pandas as pd
from sklearn.model_selection import StratifiedGroupKFold, StratifiedKFold, cross_validate
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.ensemble import RandomForestClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import make_scorer, recall_score
from sklearn.inspection import permutation_importance

warnings.filterwarnings("ignore")

# ---- paths: edit these 3 lines if your folders are different ----
DATA = "dataset/parkinsons_voice/parkinsons.csv"
REPORTS = "results/ml"
MODEL_OUT = "machine_learning/models/voice_model.joblib"
SEEDS = range(10)   # repeat the cross-validation with 10 different shuffles

df = pd.read_csv(DATA)
groups = df["name"].str.extract(r"(S\d+)")[0]
X = df.drop(columns=["name", "status"])
y = df["status"]

models = {
    "SVM": SVC(probability=True, class_weight="balanced", random_state=42),
    "RandomForest": RandomForestClassifier(n_estimators=300, class_weight="balanced", random_state=42),
    "KNN": KNeighborsClassifier(n_neighbors=5),
    "LogisticRegression": LogisticRegression(max_iter=2000, class_weight="balanced"),
}
scoring = {
    "accuracy": "accuracy",
    "balanced_accuracy": "balanced_accuracy",
    "precision": "precision",
    "sensitivity": "recall",
    "specificity": make_scorer(recall_score, pos_label=0),
    "f1": "f1",
    "roc_auc": "roc_auc",
}

def evaluate(split):
    """split='group' (honest: a person is never in train and test) or 'random' (leaky)."""
    rows = []
    for name, clf in models.items():
        pipe = Pipeline([("scaler", StandardScaler()), ("clf", clf)])
        scores = {m: [] for m in scoring}
        for seed in SEEDS:
            if split == "group":
                cv = StratifiedGroupKFold(n_splits=5, shuffle=True, random_state=seed)
                res = cross_validate(pipe, X, y, groups=groups, cv=cv, scoring=scoring)
            else:
                cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=seed)
                res = cross_validate(pipe, X, y, cv=cv, scoring=scoring)
            for m in scoring:
                scores[m].append(res[f"test_{m}"].mean())
        row = {"model": name}
        for m in scoring:
            row[m] = round(float(np.mean(scores[m])), 3)
        row["balanced_acc_std"] = round(float(np.std(scores["balanced_accuracy"])), 3)
        rows.append(row)
    return pd.DataFrame(rows).sort_values("balanced_accuracy", ascending=False)

honest = evaluate("group")
leaky = evaluate("random")
print("\n=== HONEST results (split by person) ===")
print(honest.to_string(index=False))
print("\n=== NAIVE results (random rows, same person in train and test: inflated) ===")
print(leaky.to_string(index=False))
honest.to_csv(f"{REPORTS}/model_comparison.csv", index=False)
leaky.to_csv(f"{REPORTS}/model_comparison_random_split.csv", index=False)

best = honest.iloc[0]["model"]          # chosen by balanced accuracy, not F1
print("\nBest model (balanced accuracy):", best)
final = Pipeline([("scaler", StandardScaler()), ("clf", models[best])]).fit(X, y)
imp = permutation_importance(final, X, y, n_repeats=10, random_state=42)
ranking = [X.columns[i] for i in np.argsort(imp.importances_mean)[::-1]]

joblib.dump({"model": final, "features": list(X.columns), "importance": ranking, "name": best}, MODEL_OUT)
json.dump(ranking, open(f"{REPORTS}/feature_ranking.json", "w"), indent=2)