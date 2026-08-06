import os
import joblib

def test_model_exists():
    model_path = os.path.join(os.path.dirname(__file__), '../saved_models/model.joblib')
    assert os.path.exists(model_path)

def test_model_can_predict():
    model_path = os.path.join(os.path.dirname(__file__), '../saved_models/model.joblib')
    if os.path.exists(model_path):
        model_data = joblib.load(model_path)
        assert 'classifier' in model_data
        assert 'regressor' in model_data
