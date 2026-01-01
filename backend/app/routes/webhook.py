"""
Webhook routes for handling transaction webhooks.

POST /v1/webhooks/transactions - Accepts webhook payloads and processes them
in the background. Returns 202 Accepted immediately.
"""

from fastapi import APIRouter, HTTPException, status
from fastapi.responses import JSONResponse
from app.models.transaction import TransactionCreate
from app.services.transaction_service import process_transaction

router = APIRouter()


@router.post("/transactions", status_code=status.HTTP_202_ACCEPTED)
async def receive_webhook(transaction: TransactionCreate):
    """
    Receive transaction webhook and process it in the background.
    
    Returns 202 Accepted immediately, processes transaction asynchronously.
    """
    try:
        # Start background processing (non-blocking)
        # Use asyncio.create_task for async background processing
        import asyncio
        asyncio.create_task(process_transaction(transaction))
        
        return {
            "message": "Webhook received and queued for processing"
        }
    except Exception as e:
        # Still return 202 to acknowledge receipt even on error
        print(f"Webhook handler error: {e}")
        return JSONResponse(
            status_code=status.HTTP_202_ACCEPTED,
            content={"message": "Webhook received"}
        )

