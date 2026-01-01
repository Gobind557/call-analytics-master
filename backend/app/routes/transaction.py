"""
Transaction query routes.

GET /v1/transactions/:transaction_id - Retrieve transaction status
"""

from fastapi import APIRouter, HTTPException
from app.config.database import get_supabase_client

router = APIRouter()


@router.get("/{transaction_id}")
async def get_transaction(transaction_id: str):
    """Retrieve transaction status by transaction_id."""
    try:
        supabase = get_supabase_client()
        result = supabase.table("transactions").select("*").eq("transaction_id", transaction_id).execute()
        
        if not result.data or len(result.data) == 0:
            raise HTTPException(status_code=404, detail="Transaction not found")
        
        transaction = result.data[0]
        
        # Format the response
        formatted_transaction = {
            "transaction_id": transaction.get("transaction_id", ""),
            "source_account": transaction.get("source_account", ""),
            "destination_account": transaction.get("destination_account", ""),
            "amount": float(transaction.get("amount", 0)),
            "currency": transaction.get("currency", ""),
            "status": transaction.get("status", ""),
            "created_at": str(transaction.get("created_at", "")),
            "processed_at": str(transaction.get("processed_at")) if transaction.get("processed_at") else None
        }
        
        return [formatted_transaction]
    except HTTPException:
        raise
    except Exception as e:
        print(f"Transaction query error: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

