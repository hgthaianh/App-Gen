from sqlalchemy import Column, Integer, String, Date, Float
from database import Base

class ExerciseLog(Base):
    __tablename__ = "exercise_logs"

    id = Column(Integer, primary_key=True, index=True)
    date = Column(Date, index=True)
    exercise = Column(String, index=True)
    sets = Column(Integer)
    reps = Column(Integer)
    weight = Column(Float, nullable=True) # Optional weight
