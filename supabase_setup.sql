-- =============================================
-- Run this in Supabase > SQL Editor
-- =============================================

-- Step 1: Create the users table
CREATE TABLE users (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name       TEXT NOT NULL,
  email      TEXT NOT NULL UNIQUE,
  gender     TEXT NOT NULL CHECK (gender IN ('male', 'female')),
  status     TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Step 2: Auto-update the updated_at column on every update
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_updated_at
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

-- Step 3: Allow public read/write access (for open API like GoREST)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all operations" ON users
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Step 4: Insert some sample data to test
INSERT INTO users (name, email, gender, status) VALUES
  ('Ravi Kumar',   'ravi@example.com',   'male',   'active'),
  ('Priya Sharma', 'priya@example.com',  'female', 'active'),
  ('Arjun Nair',   'arjun@example.com',  'male',   'inactive');
