import pandas as pd
import numpy as np
import os

def generate_dataset(num_rows=1500, output_path="../datasets/construction_safety_data.csv"):
    np.random.seed(42)
    
    data = {
        'site_id': np.random.randint(1, 21, num_rows),
        'worker_count': np.random.randint(5, 201, num_rows),
        'temperature_celsius': np.random.uniform(-5, 45, num_rows),
        'humidity_percent': np.random.uniform(20, 95, num_rows),
        'wind_speed_kmh': np.random.uniform(0, 60, num_rows),
        'workers_with_helmet_pct': np.random.uniform(0, 100, num_rows),
        'workers_with_vest_pct': np.random.uniform(0, 100, num_rows),
        'workers_with_gloves_pct': np.random.uniform(0, 100, num_rows),
        'workers_with_boots_pct': np.random.uniform(0, 100, num_rows),
        'equipment_age_years': np.random.uniform(0, 20, num_rows),
        'equipment_last_maintained_days': np.random.randint(0, 366, num_rows),
        'working_at_height': np.random.randint(0, 2, num_rows),
        'electrical_work': np.random.randint(0, 2, num_rows),
        'excavation_active': np.random.randint(0, 2, num_rows),
        'previous_incidents_30d': np.random.randint(0, 11, num_rows),
        'supervisor_present': np.random.randint(0, 2, num_rows),
        'training_completed_pct': np.random.uniform(0, 100, num_rows),
        'safety_audit_score': np.random.uniform(0, 100, num_rows),
    }
    
    df = pd.DataFrame(data)
    
    # Derived features for incident probability
    base_risk = 10.0
    
    risk_factors = (
        (100 - df['workers_with_helmet_pct']) * 0.2 +
        (100 - df['workers_with_vest_pct']) * 0.1 +
        (100 - df['workers_with_gloves_pct']) * 0.05 +
        (100 - df['workers_with_boots_pct']) * 0.05 +
        df['equipment_age_years'] * 0.5 +
        (df['equipment_last_maintained_days'] / 30) * 1.5 +
        df['working_at_height'] * 15 +
        df['electrical_work'] * 12 +
        df['excavation_active'] * 10 +
        df['previous_incidents_30d'] * 3 +
        (1 - df['supervisor_present']) * 15 +
        (100 - df['training_completed_pct']) * 0.2 +
        (100 - df['safety_audit_score']) * 0.3
    )
    
    weather_factors = np.where(df['temperature_celsius'] > 35, 5, 0) + \
                      np.where(df['temperature_celsius'] < 0, 5, 0) + \
                      np.where(df['wind_speed_kmh'] > 40, 10, 0)
                      
    df['incident_probability'] = base_risk + risk_factors + weather_factors
    # Add noise
    df['incident_probability'] += np.random.normal(0, 5, num_rows)
    df['incident_probability'] = df['incident_probability'].clip(0, 100)
    
    # Derived categorical risk level
    conditions = [
        (df['incident_probability'] < 25),
        (df['incident_probability'] >= 25) & (df['incident_probability'] < 50),
        (df['incident_probability'] >= 50) & (df['incident_probability'] < 75),
        (df['incident_probability'] >= 75)
    ]
    choices = ['Low', 'Medium', 'High', 'Critical']
    df['risk_level'] = np.select(conditions, choices, default='Low')
    
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    df.to_csv(output_path, index=False)
    print(f"Dataset generated at {output_path}")

if __name__ == "__main__":
    generate_dataset()
