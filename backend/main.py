"""
Main FastAPI application for transaction webhook processing.

This service handles incoming webhooks from payment processors,
acknowledges them immediately, and processes transactions asynchronously.
"""

from fastapi import FastAPI
from datetime import datetime
import os
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables - ensure we load from backend directory
backend_dir = Path(__file__).parent
env_path = backend_dir / ".env"
load_dotenv(dotenv_path=env_path)
load_dotenv()  # Also try current working directory

app = FastAPI(
    title="Transaction Webhook Service",
    description="High-performance webhook processor for payment transactions",
    version="1.0.0"
)

from app.routes import webhook, transaction
from app.config.database import init_db

# Initialize database connection
@app.on_event("startup")
async def startup_event():
    await init_db()

# Health check endpoint
@app.get("/")
async def health_check():
    """Health check endpoint to verify service availability."""
    return {
        "status": "HEALTHY",
        "current_time": datetime.utcnow().isoformat() + "Z"
    }

# Include routers
app.include_router(webhook.router, prefix="/v1/webhooks", tags=["webhooks"])
app.include_router(transaction.router, prefix="/v1/transactions", tags=["transactions"])

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=int(os.getenv("PORT", 8000)))

