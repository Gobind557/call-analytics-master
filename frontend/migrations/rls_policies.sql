-- Row Level Security (RLS) Policies for user_chart_data table
-- Run this in your Supabase SQL editor after creating the table

-- Enable RLS on the table
ALTER TABLE user_chart_data ENABLE ROW LEVEL SECURITY;

-- Policy: Allow users to read their own data
CREATE POLICY "Users can read their own chart data"
ON user_chart_data
FOR SELECT
USING (true); -- Allow all reads (or use auth.uid() if you have authentication)

-- Policy: Allow users to insert their own data
CREATE POLICY "Users can insert their own chart data"
ON user_chart_data
FOR INSERT
WITH CHECK (true); -- Allow all inserts (or use auth.uid() if you have authentication)

-- Policy: Allow users to update their own data
CREATE POLICY "Users can update their own chart data"
ON user_chart_data
FOR UPDATE
USING (true) -- Allow all updates (or use auth.uid() if you have authentication)
WITH CHECK (true);

-- Policy: Allow users to delete their own data
CREATE POLICY "Users can delete their own chart data"
ON user_chart_data
FOR DELETE
USING (true); -- Allow all deletes (or use auth.uid() if you have authentication)


