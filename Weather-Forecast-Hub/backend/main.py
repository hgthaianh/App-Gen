import os
import random
from datetime import datetime, timedelta
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import psycopg2
from psycopg2.extras import RealDictCursor
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Weather Forecast Hub API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/weatherdb")

def get_db_connection():
    try:
        conn = psycopg2.connect(DATABASE_URL, cursor_factory=RealDictCursor)
        return conn
    except Exception as e:
        print(f"Database connection error: {e}")
        return None

def init_db():
    conn = get_db_connection()
    if conn:
        with conn.cursor() as cur:
            cur.execute('''
                CREATE TABLE IF NOT EXISTS favorites (
                    id SERIAL PRIMARY KEY,
                    city VARCHAR(255) UNIQUE NOT NULL,
                    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
            ''')
        conn.commit()
        conn.close()

init_db()

class Favorite(BaseModel):
    city: str

@app.get("/weather/{city}")
def get_weather(city: str):
    # Mocking weather data since we don't have an API key requirement
    conditions = ["Sunny", "Cloudy", "Drizzle", "Rain", "Snow", "Thunderstorm"]
    
    current_temp = random.randint(-5, 35)
    current_condition = random.choice(conditions)
    
    forecast = []
    base_date = datetime.now()
    for i in range(7):
        forecast_date = base_date + timedelta(days=i)
        forecast.append({
            "date": forecast_date.strftime("%Y-%m-%d"),
            "day": forecast_date.strftime("%A"),
            "temp_max": current_temp + random.randint(1, 5),
            "temp_min": current_temp - random.randint(1, 5),
            "condition": random.choice(conditions)
        })
        
    return {
        "city": city,
        "current": {
            "temp": current_temp,
            "condition": current_condition,
            "humidity": random.randint(30, 90),
            "wind_speed": random.randint(0, 25)
        },
        "forecast": forecast
    }

@app.post("/favorites")
def add_favorite(favorite: Favorite):
    conn = get_db_connection()
    if not conn:
        raise HTTPException(status_code=500, detail="Database connection failed")
    
    try:
        with conn.cursor() as cur:
            cur.execute(
                "INSERT INTO favorites (city) VALUES (%s) ON CONFLICT (city) DO NOTHING RETURNING id, city",
                (favorite.city,)
            )
            row = cur.fetchone()
        conn.commit()
        if row:
            return {"message": "Added to favorites", "favorite": dict(row)}
        return {"message": "Already in favorites"}
    except Exception as e:
        conn.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        conn.close()

@app.get("/favorites")
def get_favorites():
    conn = get_db_connection()
    if not conn:
        # Return empty list if DB is down for demonstration purposes
        return []
    
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT * FROM favorites ORDER BY added_at DESC")
            rows = cur.fetchall()
        return [dict(row) for row in rows]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        conn.close()

@app.delete("/favorites/{city}")
def delete_favorite(city: str):
    conn = get_db_connection()
    if not conn:
        raise HTTPException(status_code=500, detail="Database connection failed")
    
    try:
        with conn.cursor() as cur:
            cur.execute("DELETE FROM favorites WHERE city = %s", (city,))
        conn.commit()
        return {"message": "Favorite deleted"}
    except Exception as e:
        conn.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        conn.close()
