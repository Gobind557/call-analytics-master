"""
Transaction processing service.

Handles background processing of transactions with:
- 30-second delay (simulating external API calls)
- Idempotency checks (prevents duplicate processing)
- Status updates
"""

import asyncio
from datetime import datetime
from app.config.database import get_supabase_client
from app.models.transaction import TransactionCreate


async def process_transaction(data: TransactionCreate):
    """
    Process a transaction in the background.
    Creates transaction record if it doesn't exist, then processes it after delay.
    """
    try:
        supabase = get_supabase_client()
        
        # Try to create transaction record (idempotency check)
        # If transaction_id already exists, this will fail gracefully
        try:
            result = supabase.table("transactions").insert({
                "transaction_id": data.transaction_id,
                "source_account": data.source_account,
                "destination_account": data.destination_account,
                "amount": data.amount,
                "currency": data.currency,
                "status": "PROCESSING",
                "created_at": datetime.utcnow().isoformat() + "Z"
            }).execute()
            
            print(f"Created new transaction: {data.transaction_id}")
        except Exception as insert_error:
            # Check if it's a duplicate key error (idempotency)
            error_str = str(insert_error).lower()
            if "duplicate" in error_str or "unique" in error_str or "23505" in error_str:
                print(f"Transaction {data.transaction_id} already exists, skipping duplicate")
                return  # Idempotency: don't process again
            raise insert_error  # Re-throw if it's a different error
        
        # Simulate external API call with 30-second delay
        await asyncio.sleep(30)
        
        # Update transaction status to PROCESSED
        supabase.table("transactions").update({
            "status": "PROCESSED",
            "processed_at": datetime.utcnow().isoformat() + "Z"
        }).eq("transaction_id", data.transaction_id).execute()
        
        print(f"Transaction {data.transaction_id} processed successfully")
    except Exception as error:
        print(f"Error processing transaction {data.transaction_id}: {error}")
        # In production, you might want to implement retry logic or dead letter queue
        raise

