from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import docker
import os

app = FastAPI(title="Browser-based Code Editor API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = docker.from_env()

class CodeExecutionRequest(BaseModel):
    language: str
    code: str

@app.post("/execute")
def execute_code(request: CodeExecutionRequest):
    if request.language not in ["python", "javascript"]:
        raise HTTPException(status_code=400, detail="Unsupported language. Use 'python' or 'javascript'.")
        
    image = "python:3.10-alpine" if request.language == "python" else "node:18-alpine"
    cmd = ["python", "-c", request.code] if request.language == "python" else ["node", "-e", request.code]
    
    try:
        container = client.containers.run(
            image,
            command=cmd,
            remove=True,
            mem_limit="128m",
            network_mode="none",
            cap_drop=["ALL"]
        )
        return {"output": container.decode("utf-8")}
    except docker.errors.ContainerError as e:
        return {"output": e.stderr.decode("utf-8")}
    except Exception as e:
        return {"output": f"Error: {str(e)}"}
