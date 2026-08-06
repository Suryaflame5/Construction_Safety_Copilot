from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class UserBase(BaseModel):
    username: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    is_active: bool
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

class AssessmentInput(BaseModel):
    site_id: int
    worker_count: int
    temperature_celsius: float
    humidity_percent: float
    wind_speed_kmh: float
    workers_with_helmet_pct: float
    workers_with_vest_pct: float
    workers_with_gloves_pct: float
    workers_with_boots_pct: float
    equipment_age_years: float
    equipment_last_maintained_days: int
    working_at_height: int
    electrical_work: int
    excavation_active: int
    previous_incidents_30d: int
    supervisor_present: int
    training_completed_pct: float
    safety_audit_score: float

class AssessmentResponse(BaseModel):
    id: int
    site_id: int
    timestamp: datetime
    predicted_risk_level: str
    predicted_incident_probability: float
    recommendations: List[str]

    class Config:
        from_attributes = True
        
class AnalyticsOverview(BaseModel):
    sites_monitored: int
    avg_risk_score: float
    incidents_this_month: int
    compliance_rate: float
    
class RiskTrend(BaseModel):
    date: str
    avg_probability: float
    
class PPECompliance(BaseModel):
    item: str
    compliance_pct: float

class SiteRiskHeatmap(BaseModel):
    site_id: int
    risk_level: str
    incident_probability: float
