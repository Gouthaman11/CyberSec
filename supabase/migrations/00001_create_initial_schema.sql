-- Create user_role enum
CREATE TYPE public.user_role AS ENUM ('user', 'admin');

-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  role public.user_role NOT NULL DEFAULT 'user'::public.user_role,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create helper function to check admin status
CREATE OR REPLACE FUNCTION is_admin(uid uuid)
RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role = 'admin'::user_role
  );
$$;

-- Create trigger function to sync new users
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  user_count int;
BEGIN
  SELECT COUNT(*) INTO user_count FROM profiles;
  INSERT INTO public.profiles (id, email, role)
  VALUES (
    NEW.id,
    NEW.email,
    CASE WHEN user_count = 0 THEN 'admin'::public.user_role ELSE 'user'::public.user_role END
  );
  RETURN NEW;
END;
$$;

-- Create trigger for user confirmation
DROP TRIGGER IF EXISTS on_auth_user_confirmed ON auth.users;
CREATE TRIGGER on_auth_user_confirmed
  AFTER UPDATE ON auth.users
  FOR EACH ROW
  WHEN (OLD.confirmed_at IS NULL AND NEW.confirmed_at IS NOT NULL)
  EXECUTE FUNCTION handle_new_user();

-- Enable RLS on profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Admins have full access to profiles" ON profiles
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Users can view their own profile" ON profiles
  FOR SELECT TO authenticated USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE TO authenticated USING (auth.uid() = id)
  WITH CHECK (role IS NOT DISTINCT FROM (SELECT role FROM profiles WHERE id = auth.uid()));

-- Create public_profiles view
CREATE VIEW public_profiles AS
  SELECT id, email, role FROM profiles;

-- Create threats table for threat monitoring
CREATE TABLE public.threats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  threat_type TEXT NOT NULL,
  severity TEXT NOT NULL CHECK (severity IN ('critical', 'high', 'medium', 'low')),
  description TEXT,
  source TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'resolved', 'investigating')),
  detected_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create phishing_scans table
CREATE TABLE public.phishing_scans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  scan_type TEXT NOT NULL CHECK (scan_type IN ('url', 'email')),
  target TEXT NOT NULL,
  risk_score INTEGER NOT NULL CHECK (risk_score >= 0 AND risk_score <= 100),
  is_phishing BOOLEAN NOT NULL DEFAULT false,
  details JSONB,
  scanned_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create malware_scans table
CREATE TABLE public.malware_scans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_size BIGINT,
  scan_status TEXT NOT NULL DEFAULT 'pending' CHECK (scan_status IN ('pending', 'scanning', 'completed', 'failed')),
  threats_found INTEGER NOT NULL DEFAULT 0,
  is_malicious BOOLEAN NOT NULL DEFAULT false,
  scan_results JSONB,
  scanned_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create vulnerability_scans table
CREATE TABLE public.vulnerability_scans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  scan_target TEXT NOT NULL,
  vulnerabilities_found INTEGER NOT NULL DEFAULT 0,
  critical_count INTEGER NOT NULL DEFAULT 0,
  high_count INTEGER NOT NULL DEFAULT 0,
  medium_count INTEGER NOT NULL DEFAULT 0,
  low_count INTEGER NOT NULL DEFAULT 0,
  scan_status TEXT NOT NULL DEFAULT 'pending' CHECK (scan_status IN ('pending', 'scanning', 'completed', 'failed')),
  scan_results JSONB,
  scanned_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create incidents table
CREATE TABLE public.incidents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  severity TEXT NOT NULL CHECK (severity IN ('critical', 'high', 'medium', 'low')),
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'investigating', 'resolved', 'closed')),
  attachments JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create activity_logs table
CREATE TABLE public.activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  category TEXT NOT NULL,
  details JSONB,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS on all tables
ALTER TABLE threats ENABLE ROW LEVEL SECURITY;
ALTER TABLE phishing_scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE malware_scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE vulnerability_scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE incidents ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- Policies for threats
CREATE POLICY "Users can view their own threats" ON threats
  FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own threats" ON threats
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins can view all threats" ON threats
  FOR SELECT TO authenticated USING (is_admin(auth.uid()));

-- Policies for phishing_scans
CREATE POLICY "Users can view their own phishing scans" ON phishing_scans
  FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own phishing scans" ON phishing_scans
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins can view all phishing scans" ON phishing_scans
  FOR SELECT TO authenticated USING (is_admin(auth.uid()));

-- Policies for malware_scans
CREATE POLICY "Users can view their own malware scans" ON malware_scans
  FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own malware scans" ON malware_scans
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins can view all malware scans" ON malware_scans
  FOR SELECT TO authenticated USING (is_admin(auth.uid()));

-- Policies for vulnerability_scans
CREATE POLICY "Users can view their own vulnerability scans" ON vulnerability_scans
  FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own vulnerability scans" ON vulnerability_scans
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins can view all vulnerability scans" ON vulnerability_scans
  FOR SELECT TO authenticated USING (is_admin(auth.uid()));

-- Policies for incidents
CREATE POLICY "Users can view their own incidents" ON incidents
  FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own incidents" ON incidents
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own incidents" ON incidents
  FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins can view all incidents" ON incidents
  FOR SELECT TO authenticated USING (is_admin(auth.uid()));
CREATE POLICY "Admins can update all incidents" ON incidents
  FOR UPDATE TO authenticated USING (is_admin(auth.uid()));

-- Policies for activity_logs
CREATE POLICY "Users can view their own activity logs" ON activity_logs
  FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own activity logs" ON activity_logs
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins can view all activity logs" ON activity_logs
  FOR SELECT TO authenticated USING (is_admin(auth.uid()));

-- Insert demo data for threats
INSERT INTO threats (threat_type, severity, description, source, status, detected_at) VALUES
  ('Malware', 'critical', 'Trojan detected in system files', 'System Scan', 'investigating', NOW() - INTERVAL '2 hours'),
  ('Phishing', 'high', 'Suspicious email from unknown sender', 'Email Filter', 'active', NOW() - INTERVAL '5 hours'),
  ('DDoS', 'medium', 'Unusual traffic pattern detected', 'Network Monitor', 'resolved', NOW() - INTERVAL '1 day'),
  ('Brute Force', 'high', 'Multiple failed login attempts', 'Auth System', 'active', NOW() - INTERVAL '30 minutes');

-- Create indexes for better performance
CREATE INDEX idx_threats_user_id ON threats(user_id);
CREATE INDEX idx_threats_severity ON threats(severity);
CREATE INDEX idx_phishing_scans_user_id ON phishing_scans(user_id);
CREATE INDEX idx_malware_scans_user_id ON malware_scans(user_id);
CREATE INDEX idx_vulnerability_scans_user_id ON vulnerability_scans(user_id);
CREATE INDEX idx_incidents_user_id ON incidents(user_id);
CREATE INDEX idx_activity_logs_user_id ON activity_logs(user_id);
CREATE INDEX idx_activity_logs_created_at ON activity_logs(created_at DESC);