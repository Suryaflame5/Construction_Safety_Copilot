import pandas as pd
import numpy as np
import os
import json
import joblib
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.ensemble import GradientBoostingClassifier, GradientBoostingRegressor
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

def train_and_evaluate():
    data_path = "../datasets/construction_safety_data.csv"
    if not os.path.exists(data_path):
        print(f"Data not found at {data_path}. Run generate_dataset.py first.")
        return
        
    df = pd.read_csv(data_path)
    
    # Features and targets
    features = [
        'site_id', 'worker_count', 'temperature_celsius', 'humidity_percent',
        'wind_speed_kmh', 'workers_with_helmet_pct', 'workers_with_vest_pct',
        'workers_with_gloves_pct', 'workers_with_boots_pct', 'equipment_age_years',
        'equipment_last_maintained_days', 'working_at_height', 'electrical_work',
        'excavation_active', 'previous_incidents_30d', 'supervisor_present',
        'training_completed_pct', 'safety_audit_score'
    ]
    
    X = df[features]
    y_reg = df['incident_probability']
    y_clf = df['risk_level']
    
    # Preprocessing
    numeric_features = features
    numeric_transformer = Pipeline(steps=[
        ('scaler', StandardScaler())
    ])
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', numeric_transformer, numeric_features)
        ])
        
    # Split data
    X_train, X_test, y_train_reg, y_test_reg, y_train_clf, y_test_clf = train_test_split(
        X, y_reg, y_clf, test_size=0.2, random_state=42
    )
    
    # Model 1: Classifier
    clf_pipeline = Pipeline(steps=[
        ('preprocessor', preprocessor),
        ('classifier', GradientBoostingClassifier(n_estimators=100, random_state=42))
    ])
    clf_pipeline.fit(X_train, y_train_clf)
    y_pred_clf = clf_pipeline.predict(X_test)
    
    clf_metrics = {
        'accuracy': accuracy_score(y_test_clf, y_pred_clf),
        'precision_macro': precision_score(y_test_clf, y_pred_clf, average='macro', zero_division=0),
        'recall_macro': recall_score(y_test_clf, y_pred_clf, average='macro', zero_division=0),
        'f1_macro': f1_score(y_test_clf, y_pred_clf, average='macro', zero_division=0)
    }
    
    # Model 2: Regressor
    reg_pipeline = Pipeline(steps=[
        ('preprocessor', preprocessor),
        ('regressor', GradientBoostingRegressor(n_estimators=100, random_state=42))
    ])
    reg_pipeline.fit(X_train, y_train_reg)
    y_pred_reg = reg_pipeline.predict(X_test)
    
    reg_metrics = {
        'mae': mean_absolute_error(y_test_reg, y_pred_reg),
        'rmse': np.sqrt(mean_squared_error(y_test_reg, y_pred_reg)),
        'r2': r2_score(y_test_reg, y_pred_reg)
    }
    
    # Save models and metrics
    os.makedirs("../saved_models", exist_ok=True)
    model_data = {
        'classifier': clf_pipeline,
        'regressor': reg_pipeline,
        'features': features
    }
    joblib.dump(model_data, "../saved_models/model.joblib")
    
    metrics = {
        'classification': clf_metrics,
        'regression': reg_metrics
    }
    with open("../saved_models/metrics.json", "w") as f:
        json.dump(metrics, f, indent=4)
        
    print("Models trained and saved to saved_models/model.joblib")
    print("Metrics saved to saved_models/metrics.json")
    print(json.dumps(metrics, indent=2))

if __name__ == "__main__":
    train_and_evaluate()
