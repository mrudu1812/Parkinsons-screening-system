import joblib
import pandas as pd
from pathlib import Path

_MODEL_PATH = Path(__file__).resolve().parent / "models" / "voice_model.joblib"
_bundle = None

def _load():
    global _bundle
    if _bundle is None:
        _bundle = joblib.load(_MODEL_PATH)
    return _bundle

def predict(features: dict) -> dict:
    """features = dict of the 22 MDVP voice measurements (keys = column names)."""
    b = _load()
    missing = [f for f in b["features"] if f not in features]
    if missing:
        raise ValueError(f"Missing features: {missing}")
    X = pd.DataFrame([features])[b["features"]]
    p = float(b["model"].predict_proba(X)[0, 1])
    return {
        "modality": "voice",
        "model": b["name"],
        "label": "Parkinson's pattern detected" if p >= 0.5 else "No Parkinson's pattern detected",
        "probability": round(p, 4),
        "risk_level": "high" if p >= 0.7 else "moderate" if p >= 0.4 else "low",
        "top_features": [{"name": f, "value": float(features[f])} for f in b["importance"][:5]],
        "disclaimer": "Screening support only. Not a medical diagnosis.",
    }