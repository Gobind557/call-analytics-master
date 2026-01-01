"""
Transaction model for Supabase PostgreSQL.

Pydantic models for transaction data validation.
"""

from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class TransactionCreate(BaseModel):
    """Model for creating a new transaction."""
    transaction_id: str
    source_account: str
    destination_account: str
    amount: float
    currency: str


class TransactionResponse(BaseModel):
    """Model for transaction response."""
    transaction_id: str
    source_account: str
    destination_account: str
    amount: float
    currency: str
    status: str
    created_at: str
    processed_at: Optional[str] = None
    
    class Config:
        # Allow extra fields from database (like 'id')
        extra = "ignore"

