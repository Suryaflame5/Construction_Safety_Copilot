from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import json

import models, schemas, auth
from database import get_db
from ml.predictor import predictor

router = APIRouter(prefix="/predictions", tags=["predictions"])

def get_recommendations(inputs: schemas.AssessmentInput, risk_level: str):
    recommendations = []
    
    if inputs.workers_with_helmet_pct < 80:
        recommendations.append("Enforce helmet policy immediately")
    if inputs.equipment_last_maintained_days > 30:
        recommendations.append("Schedule equipment maintenance")
    if inputs.working_at_height and inputs.workers_with_vest_pct < 100:
        recommendations.append("Mandatory harness check")
    if risk_level == "Critical":
        recommendations.append("STOP WORK - Evacuate and reassess")
    if inputs.previous_incidents_30d > 3:
        recommendations.append("Launch safety investigation")
    if inputs.supervisor_present == 0:
        recommendations.append("Assign supervisor immediately")
        
    if not recommendations:
        recommendations.append("Maintain current safety protocols")
        
    return recommendations

@router.post("/assess-risk", response_model=schemas.AssessmentResponse)
def assess_risk(
    assessment_input: schemas.AssessmentInput,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    try:
        input_data = assessment_input.model_dump()
        prediction = predictor.predict(input_data)
        
        risk_level = prediction["risk_level"]
        incident_probability = prediction["incident_probability"]
        
        recs = get_recommendations(assessment_input, risk_level)
        
        db_assessment = models.Assessment(
            **input_data,
            predicted_risk_level=risk_level,
            predicted_incident_probability=incident_probability,
            recommendations=json.dumps(recs)
        )
        db.add(db_assessment)
        db.commit()
        db.refresh(db_assessment)
        
        return schemas.AssessmentResponse(
            id=db_assessment.id,
            site_id=db_assessment.site_id,
            timestamp=db_assessment.timestamp,
            predicted_risk_level=db_assessment.predicted_risk_level,
            predicted_incident_probability=db_assessment.predicted_incident_probability,
            recommendations=recs
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/history", response_model=List[schemas.AssessmentResponse])
def get_prediction_history(
    skip: int = 0, limit: int = 100,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    assessments = db.query(models.Assessment).order_by(models.Assessment.timestamp.desc()).offset(skip).limit(limit).all()
    
    result = []
    for a in assessments:
        result.append(schemas.AssessmentResponse(
            id=a.id,
            site_id=a.site_id,
            timestamp=a.timestamp,
            predicted_risk_level=a.predicted_risk_level,
            predicted_incident_probability=a.predicted_incident_probability,
            recommendations=json.loads(a.recommendations) if a.recommendations else []
        ))
    return result
