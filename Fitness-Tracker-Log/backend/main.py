from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from datetime import date, timedelta

import models, schemas
from database import engine, SessionLocal
from fastapi.middleware.cors import CORSMiddleware

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Fitness Tracker")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/logs/", response_model=schemas.ExerciseLog)
def create_log(log: schemas.ExerciseLogCreate, db: Session = Depends(get_db)):
    db_log = models.ExerciseLog(**log.dict())
    db.add(db_log)
    db.commit()
    db.refresh(db_log)
    return db_log

@app.get("/logs/", response_model=List[schemas.ExerciseLog])
def read_logs(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    logs = db.query(models.ExerciseLog).order_by(models.ExerciseLog.date.desc()).offset(skip).limit(limit).all()
    return logs

@app.get("/stats/weekly/", response_model=list)
def get_weekly_stats(db: Session = Depends(get_db)):
    # Calculate weekly activity: total sets or reps per day for the last 7 days
    today = date.today()
    last_week = today - timedelta(days=7)
    
    stats = db.query(
        models.ExerciseLog.date,
        func.sum(models.ExerciseLog.sets).label('total_sets'),
        func.sum(models.ExerciseLog.reps).label('total_reps')
    ).filter(models.ExerciseLog.date >= last_week).group_by(models.ExerciseLog.date).order_by(models.ExerciseLog.date).all()
    
    return [
        {"date": stat.date.strftime("%Y-%m-%d"), "sets": stat.total_sets, "reps": stat.total_reps} 
        for stat in stats
    ]
