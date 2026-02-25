from fastapi import APIRouter, HTTPException
from models import RecipeRequest, RecipeResponse
from database import recipe_collection
import os
from google import genai
from datetime import datetime, timezone
import json

router = APIRouter()

# Initialize Google GenAI client
client = genai.Client()

@router.post("/generate", response_model=RecipeResponse)
async def generate_recipe(request: RecipeRequest):
    if not request.ingredients:
        raise HTTPException(status_code=400, detail="Ingredients list cannot be empty")
    
    ingredients_str = ", ".join(request.ingredients)
    prompt = f"Create a delicious recipe using the following ingredients: {ingredients_str}. Return the recipe in a structured format with a title, ingredients used, and step-by-step instructions. Please format it beautifully."
    
    try:
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
            config=genai.types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema={
                    "type": "OBJECT",
                    "properties": {
                        "title": {"type": "STRING"},
                        "ingredients_used": {
                            "type": "ARRAY",
                            "items": {"type": "STRING"}
                        },
                        "instructions": {
                            "type": "ARRAY",
                            "items": {"type": "STRING"}
                        }
                    },
                    "required": ["title", "ingredients_used", "instructions"]
                },
            ),
        )
        recipe_data = json.loads(response.text)
        
        # Save to database
        recipe_dict = {
            "title": recipe_data["title"],
            "ingredients_used": recipe_data["ingredients_used"],
            "instructions": recipe_data["instructions"],
            "created_at": datetime.now(timezone.utc)
        }
        
        new_recipe = await recipe_collection.insert_one(recipe_dict)
        created_recipe = await recipe_collection.find_one({"_id": new_recipe.inserted_id})
        
        # Convert ObjectId to string for response
        created_recipe["_id"] = str(created_recipe["_id"])
        return created_recipe

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/", response_model=list[RecipeResponse])
async def get_recipes():
    recipes = []
    async for recipe in recipe_collection.find().sort("created_at", -1):
        recipe["_id"] = str(recipe["_id"])
        recipes.append(recipe)
    return recipes
