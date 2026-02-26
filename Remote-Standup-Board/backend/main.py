from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from pydantic import BaseModel
import databases
import sqlalchemy

DATABASE_URL = "sqlite:///./standup.db"
database = databases.Database(DATABASE_URL)
metadata = sqlalchemy.MetaData()

standups = sqlalchemy.Table(
    "standups",
    metadata,
    sqlalchemy.Column("id", sqlalchemy.Integer, primary_key=True),
    sqlalchemy.Column("user", sqlalchemy.String, nullable=False),
    sqlalchemy.Column("yesterday", sqlalchemy.String),
    sqlalchemy.Column("today", sqlalchemy.String),
    sqlalchemy.Column("blockers", sqlalchemy.String),
)

engine = sqlalchemy.create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
metadata.create_all(engine)

app = FastAPI(title="Remote Standup Board API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class StandupIn(BaseModel):
    user: str
    yesterday: str = ""
    today: str = ""
    blockers: str = ""

class Standup(StandupIn):
    id: int

@app.on_event("startup")
async def startup():
    await database.connect()

@app.on_event("shutdown")
async def shutdown():
    await database.disconnect()

@app.get("/standups/", response_model=List[Standup])
async def read_standups():
    query = standups.select()
    return await database.fetch_all(query)

@app.post("/standups/", response_model=Standup)
async def create_standup(standup: StandupIn):
    query = standups.insert().values(
        user=standup.user, yesterday=standup.yesterday, today=standup.today, blockers=standup.blockers
    )
    last_record_id = await database.execute(query)
    return {**standup.dict(), "id": last_record_id}
