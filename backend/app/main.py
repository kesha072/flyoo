from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import text

from backend.app.core.db import get_db

app = FastAPI(
    title="FLYOO API",
    description="AI-powered shopping application backend",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    reply: str


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "message": "FLYOO backend is running successfully"
    }
@app.get("/database-health")

def database_health(db: Session = Depends(get_db)):
    result = db.execute(
        text("SELECT current_database()")
    ).scalar()

    return {
        "status": "connected",
        "database": result,
        "message": "FLYOO PostgreSQL connection successful"
    }




@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    return {
        "reply": f"Welcome to FLYOO! You asked: {request.message}. How can I help you shop today?"
    }