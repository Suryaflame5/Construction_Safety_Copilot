from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from datetime import datetime, timedelta

import models, schemas, auth
from database import get_db

router = APIRouter(prefix="/analytics", tags=["analytics"])

@router.get("/overview", response_model=schemas.AnalyticsOverview)
def get_overview(db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    total_sites = db.query(models.Assessment.site_id).distinct().count()
    
    avg_prob = db.query(func.avg(models.Assessment.predicted_incident_probability)).scalar() or 0.0
    
    month_ago = datetime.utcnow() - timedelta(days=30)
    incidents_query = db.query(func.sum(models.Assessment.previous_incidents_30d)).filter(models.Assessment.timestamp >= month_ago).scalar()
    incidents_this_month = int(incidents_query) if incidents_query else 0
    
    # Calculate average compliance
    avg_helmet = db.query(func.avg(models.Assessment.workers_with_helmet_pct)).scalar() or 0.0
    avg_vest = db.query(func.avg(models.Assessment.workers_with_vest_pct)).scalar() or 0.0
    avg_gloves = db.query(func.avg(models.Assessment.workers_with_gloves_pct)).scalar() or 0.0
    avg_boots = db.query(func.avg(models.Assessment.workers_with_boots_pct)).scalar() or 0.0
    
    compliance_rate = (avg_helmet + avg_vest + avg_gloves + avg_boots) / 4
    
    return schemas.AnalyticsOverview(
        sites_monitored=total_sites if total_sites > 0 else 20, # mock 20 if no data
        avg_risk_score=avg_prob,
        incidents_this_month=incidents_this_month,
        compliance_rate=compliance_rate
    )

@router.get("/risk-trend", response_model=List[schemas.RiskTrend])
def get_risk_trend(db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    # Group by date for last 30 days
    # SQLite datetime function can extract date
    month_ago = datetime.utcnow() - timedelta(days=30)
    
    results = db.query(
        func.date(models.Assessment.timestamp).label("date"),
        func.avg(models.Assessment.predicted_incident_probability).label("avg_prob")
    ).filter(models.Assessment.timestamp >= month_ago).group_by(func.date(models.Assessment.timestamp)).all()
    
    trends = []
    for r in results:
        trends.append(schemas.RiskTrend(date=r.date, avg_probability=r.avg_prob))
        
    if not trends:
        # Mock some data if empty
        base_date = datetime.utcnow() - timedelta(days=30)
        for i in range(30):
            trends.append(schemas.RiskTrend(
                date=(base_date + timedelta(days=i)).strftime('%Y-%m-%d'),
                avg_probability=15.0 + (i % 5) * 2.0
            ))
            
    return trends

@router.get("/ppe-compliance", response_model=List[schemas.PPECompliance])
def get_ppe_compliance(db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    avg_helmet = db.query(func.avg(models.Assessment.workers_with_helmet_pct)).scalar() or 85.0
    avg_vest = db.query(func.avg(models.Assessment.workers_with_vest_pct)).scalar() or 90.0
    avg_gloves = db.query(func.avg(models.Assessment.workers_with_gloves_pct)).scalar() or 75.0
    avg_boots = db.query(func.avg(models.Assessment.workers_with_boots_pct)).scalar() or 95.0
    
    return [
        schemas.PPECompliance(item="Helmet", compliance_pct=avg_helmet),
        schemas.PPECompliance(item="Vest", compliance_pct=avg_vest),
        schemas.PPECompliance(item="Gloves", compliance_pct=avg_gloves),
        schemas.PPECompliance(item="Boots", compliance_pct=avg_boots),
    ]

@router.get("/incident-heatmap", response_model=List[schemas.SiteRiskHeatmap])
def get_incident_heatmap(db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    results = db.query(
        models.Assessment.site_id,
        models.Assessment.predicted_risk_level,
        func.avg(models.Assessment.predicted_incident_probability).label("prob")
    ).group_by(models.Assessment.site_id, models.Assessment.predicted_risk_level).all()
    
    heatmap = []
    for r in results:
        heatmap.append(schemas.SiteRiskHeatmap(
            site_id=r.site_id,
            risk_level=r.predicted_risk_level,
            incident_probability=r.prob
        ))
        
    if not heatmap:
        for i in range(1, 13):
            heatmap.append(schemas.SiteRiskHeatmap(
                site_id=i,
                risk_level="Low" if i % 3 != 0 else "High",
                incident_probability=15.0 if i % 3 != 0 else 65.0
            ))
            
    return heatmap
