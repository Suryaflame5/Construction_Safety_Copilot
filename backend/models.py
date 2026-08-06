from sqlalchemy import Boolean, Column, Integer, String, Float, DateTime
from database import Base
import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    is_active = Column(Boolean, default=True)

class Assessment(Base):
    __tablename__ = "assessments"

    id = Column(Integer, primary_key=True, index=True)
    site_id = Column(Integer, index=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    
    # Input features
    worker_count = Column(Integer)
    temperature_celsius = Column(Float)
    humidity_percent = Column(Float)
    wind_speed_kmh = Column(Float)
    workers_with_helmet_pct = Column(Float)
    workers_with_vest_pct = Column(Float)
    workers_with_gloves_pct = Column(Float)
    workers_with_boots_pct = Column(Float)
    equipment_age_years = Column(Float)
    equipment_last_maintained_days = Column(Integer)
    working_at_height = Column(Integer)
    electrical_work = Column(Integer)
    excavation_active = Column(Integer)
    previous_incidents_30d = Column(Integer)
    supervisor_present = Column(Integer)
    training_completed_pct = Column(Float)
    safety_audit_score = Column(Float)
    
    # Predictions
    predicted_risk_level = Column(String)
    predicted_incident_probability = Column(Float)
    
    # Recommendations stored as JSON string
    recommendations = Column(String)
