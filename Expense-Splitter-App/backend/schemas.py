from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

# Users
class UserBase(BaseModel):
    name: str
    email: str

class UserCreate(UserBase):
    pass

class User(UserBase):
    id: int
    class Config:
        from_attributes = True

# Groups
class GroupBase(BaseModel):
    name: str
    description: Optional[str] = None

class GroupCreate(GroupBase):
    pass

class Group(GroupBase):
    id: int
    class Config:
        from_attributes = True

# Expense Participants
class ExpenseParticipantBase(BaseModel):
    user_id: int
    amount_owed: float

class ExpenseParticipantCreate(ExpenseParticipantBase):
    pass

class ExpenseParticipant(ExpenseParticipantBase):
    id: int
    class Config:
        from_attributes = True

# Expenses
class ExpenseBase(BaseModel):
    description: str
    amount: float
    group_id: int
    payer_id: int

class ExpenseCreate(ExpenseBase):
    participants: List[ExpenseParticipantCreate]

class Expense(ExpenseBase):
    id: int
    date: datetime
    participants: List[ExpenseParticipant]
    class Config:
        from_attributes = True

# Settlements (Algorithm output)
class Settlement(BaseModel):
    from_user_id: int
    from_user_name: str
    to_user_id: int
    to_user_name: str
    amount: float
