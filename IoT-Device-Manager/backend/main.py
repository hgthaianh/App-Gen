import json
import logging
from typing import List, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import redis

app = FastAPI(title="IoT Device Manager API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Connect to Redis. Fallback to in-memory if Redis is unavailable.
try:
    redis_client = redis.Redis(host='localhost', port=6379, db=0, decode_responses=True)
    redis_client.ping()
    USE_REDIS = True
except redis.ConnectionError:
    logging.warning("Redis is not available. Using in-memory dictionary for real-time status caching.")
    USE_REDIS = False

in_memory_db = {}

class Device(BaseModel):
    id: str
    name: str
    type: str
    status: str
    temperature: Optional[float] = None
    battery_level: Optional[int] = None
    firmware_version: str

def init_db():
    initial_devices = [
        Device(id="dev-001", name="Smart Thermostat", type="climate", status="online", temperature=22.5, battery_level=98, firmware_version="v1.2.0"),
        Device(id="dev-002", name="Living Room Light", type="lighting", status="online", temperature=None, battery_level=100, firmware_version="v2.0.1"),
        Device(id="dev-003", name="Garage Door Sensor", type="security", status="offline", temperature=18.0, battery_level=15, firmware_version="v1.0.5"),
        Device(id="dev-004", name="Water Leak Detector", type="safety", status="online", temperature=None, battery_level=85, firmware_version="v1.1.0"),
        Device(id="dev-005", name="Outdoor Camera", type="security", status="error", temperature=35.2, battery_level=42, firmware_version="v3.4.1"),
    ]
    for d in initial_devices:
        save_device(d)

def save_device(device: Device):
    if USE_REDIS:
        redis_client.hset("devices", device.id, device.json())
    else:
        in_memory_db[device.id] = device.dict()

def get_devices() -> List[Device]:
    if USE_REDIS:
        devices_data = redis_client.hgetall("devices")
        if not devices_data:
            init_db()
            devices_data = redis_client.hgetall("devices")
        return [Device(**json.loads(d)) for d in devices_data.values()]
    else:
        if not in_memory_db:
            init_db()
        return [Device(**d) for d in in_memory_db.values()]

def get_device(device_id: str) -> Optional[Device]:
    if USE_REDIS:
        data = redis_client.hget("devices", device_id)
        if data:
            return Device(**json.loads(data))
    else:
        data = in_memory_db.get(device_id)
        if data:
            return Device(**data)
    return None

@app.on_event("startup")
def startup_event():
    init_db()

@app.get("/devices", response_model=List[Device])
def list_devices():
    return get_devices()

@app.get("/devices/{device_id}", response_model=Device)
def retrieve_device(device_id: str):
    dev = get_device(device_id)
    if not dev:
        raise HTTPException(status_code=404, detail="Device not found")
    return dev

@app.put("/devices/{device_id}", response_model=Device)
def update_device(device_id: str, updated_data: Device):
    if updated_data.id != device_id:
        raise HTTPException(status_code=400, detail="Device ID cannot be changed")
    dev = get_device(device_id)
    if not dev:
        raise HTTPException(status_code=404, detail="Device not found")
    save_device(updated_data)
    return updated_data
