from pydantic import BaseModel
from datetime import date
from typing import Optional

class ExerciseLogBase(BaseModel):
    date: date
    exercise: str
    sets: int
    reps: int
    weight: Optional[float] = None

class ExerciseLogCreate(ExerciseLogBase):
    pass

class ExerciseLog(ExerciseLogBase):
    id: int

    class Config:
        orm_mode = True
        from_attributes = True
