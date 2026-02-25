from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime, timezone

class RecipeRequest(BaseModel):
    ingredients: List[str]

class RecipeResponse(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    title: str
    ingredients_used: List[str]
    instructions: List[str]
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
