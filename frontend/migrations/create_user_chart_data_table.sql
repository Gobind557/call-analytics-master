-- Create user_chart_data table for storing custom chart values
-- Run this in your Supabase SQL editor

CREATE TABLE IF NOT EXISTS user_chart_data (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  chart_type VARCHAR(50) NOT NULL,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(email, chart_type)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_user_chart_data_email ON user_chart_data(email);
CREATE INDEX IF NOT EXISTS idx_user_chart_data_chart_type ON user_chart_data(chart_type);
CREATE INDEX IF NOT EXISTS idx_user_chart_data_updated_at ON user_chart_data(updated_at);

-- Add check constraint for chart_type
ALTER TABLE user_chart_data 
ADD CONSTRAINT check_chart_type 
CHECK (chart_type IN ('sad_path', 'call_duration'));

