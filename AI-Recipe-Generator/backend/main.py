from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import router as recipe_router

app = FastAPI(title="AI Recipe Generator API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(recipe_router, prefix="/api/recipes", tags=["recipes"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the AI Recipe Generator API"}
