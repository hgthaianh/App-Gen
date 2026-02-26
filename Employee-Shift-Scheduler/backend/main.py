import json
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import redis.asyncio as redis

app = FastAPI(title="Employee Shift Scheduler API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

redis_client = None

@app.on_event("startup")
async def startup():
    global redis_client
    redis_client = redis.Redis(host="localhost", port=6379, db=0, decode_responses=True)

@app.on_event("shutdown")
async def shutdown():
    global redis_client
    await redis_client.close()

class ShiftEvent(BaseModel):
    id: str
    title: str
    start: str
    end: str
    employee: str

@app.get("/shifts")
async def get_shifts():
    shifts_json = await redis_client.get("shifts")
    if shifts_json:
        return json.loads(shifts_json)
    return []

@app.post("/shifts")
async def add_shift(shift: ShiftEvent):
    shifts_json = await redis_client.get("shifts")
    shifts = json.loads(shifts_json) if shifts_json else []
    shifts.append(shift.dict())
    await redis_client.set("shifts", json.dumps(shifts))
    return shift
