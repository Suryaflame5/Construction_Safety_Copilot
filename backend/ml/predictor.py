import os
import joblib
import pandas as pd

class Predictor:
    def __init__(self):
        self.model_data = None
        self.load_model()

    def load_model(self):
        model_path = os.path.join(os.path.dirname(__file__), '../../saved_models/model.joblib')
        if os.path.exists(model_path):
            self.model_data = joblib.load(model_path)
            
    def predict(self, input_data: dict):
        if not self.model_data:
            self.load_model()
            if not self.model_data:
                return {"risk_level": "Unknown", "incident_probability": 0.0}
                
        features = self.model_data['features']
        clf = self.model_data['classifier']
        reg = self.model_data['regressor']
        
        # Ensure correct order
        df = pd.DataFrame([input_data])[features]
        
        risk_level = clf.predict(df)[0]
        incident_probability = float(reg.predict(df)[0])
        
        return {
            "risk_level": risk_level,
            "incident_probability": max(0.0, min(100.0, incident_probability))
        }

predictor = Predictor()
