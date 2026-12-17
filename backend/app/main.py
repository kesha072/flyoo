from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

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


@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    return {
        "reply": f"Welcome to FLYOO! You asked: {request.message}. How can I help you shop today?"
    }