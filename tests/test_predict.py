import pandas as pd
from machine_learning.predict import predict

df = pd.read_csv("dataset/parkinsons_voice/parkinsons.csv")
for status in (1, 0):
    row = df[df["status"] == status].iloc[0].drop(["name", "status"]).to_dict()
    print("Actual status:", status)
    print(predict(row), "\n")