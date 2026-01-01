"""
Supabase database connection configuration.
"""

from supabase import create_client, Client
import os
from pathlib import Path
from dotenv import load_dotenv

_supabase: Client | None = None


def get_supabase_client() -> Client:
    """Get or create Supabase client instance."""
    global _supabase
    
    if _supabase is not None:
        return _supabase
    
    # Load environment variables
    backend_dir = Path(__file__).parent.parent.parent
    load_dotenv(backend_dir / ".env")
    
    supabase_url = os.getenv("SUPABASE_URL")
    supabase_key = os.getenv("SUPABASE_SERVICE_KEY")
    
    if not supabase_url or not supabase_key:
        raise ValueError(
            "Missing Supabase configuration. Please set SUPABASE_URL and SUPABASE_SERVICE_KEY"
        )
    
    _supabase = create_client(supabase_url, supabase_key)
    return _supabase


async def init_db():
    """Initialize database connection."""
    get_supabase_client()