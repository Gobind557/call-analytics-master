# Walnut - Transaction Webhook Service & Call Analytics Dashboard

A full-stack application consisting of:
- **Backend**: High-performance webhook service for processing payment transactions
- **Frontend**: Call analytics dashboard with interactive charts

## Project Structure

```
walnut/
├── backend/          # Python FastAPI webhook service
├── frontend/         # React + TypeScript analytics dashboard
└── README.md
```

## Architecture Overview

### Backend
- **Framework**: FastAPI (Python)
- **Database**: Supabase (PostgreSQL)
- **Background Processing**: Async/await with asyncio.sleep
- **Idempotency**: PostgreSQL unique constraint on transaction_id

### Frontend
- **Framework**: React 18 + TypeScript
- **Charts**: Recharts or similar
- **Styling**: Tailwind CSS (matching superbryn.com theme)
- **Auth/Storage**: Supabase

## Getting Started

### Backend Setup
```bash
cd backend

# Create virtual environment (recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up Supabase:
# 1. Create a Supabase project at https://supabase.com
# 2. Run the SQL migration in backend/migrations/create_transactions_table.sql
# 3. Create .env file and add your Supabase credentials:
#    SUPABASE_URL=your_supabase_url
#    SUPABASE_SERVICE_KEY=your_service_role_key
#    PORT=8000

# Run the server
python main.py
# Or: uvicorn main:app --reload
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

- `POST /v1/webhooks/transactions` - Webhook endpoint (returns 202)
- `GET /` - Health check
- `GET /v1/transactions/{transaction_id}` - Query transaction status



