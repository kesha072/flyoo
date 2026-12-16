from fastapi import FastAPI

app = FastAPI(
    title="FLYOO API",
    description="AI-powered shopping application backend",
    version="1.0.0"
)

@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "message": "FLYOO backend is running successfully"
    }