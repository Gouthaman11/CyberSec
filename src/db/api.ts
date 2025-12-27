import { supabase } from './supabase';
import type {
  Profile,
  Threat,
  PhishingScan,
  MalwareScan,
  VulnerabilityScan,
  Incident,
  ActivityLog,
  DashboardStats,
} from '@/types/types';

// Profile operations
export async function getProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    console.error('Error fetching profile:', error);
    return null;
  }
  return data;
}

export async function getAllProfiles(): Promise<Profile[]> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching profiles:', error);
    return [];
  }
  return Array.isArray(data) ? data : [];
}

export async function updateProfileRole(userId: string, role: 'user' | 'admin'): Promise<boolean> {
  const { error } = await supabase
    .from('profiles')
    .update({ role, updated_at: new Date().toISOString() })
    .eq('id', userId);

  if (error) {
    console.error('Error updating profile role:', error);
    return false;
  }
  return true;
}

// Threat operations
export async function getThreats(userId?: string): Promise<Threat[]> {
  let query = supabase
    .from('threats')
    .select('*')
    .order('detected_at', { ascending: false });

  if (userId) {
    query = query.eq('user_id', userId);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching threats:', error);
    return [];
  }
  return Array.isArray(data) ? data : [];
}

export async function getRecentThreats(limit = 5): Promise<Threat[]> {
  const { data, error } = await supabase
    .from('threats')
    .select('*')
    .order('detected_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching recent threats:', error);
    return [];
  }
  return Array.isArray(data) ? data : [];
}

export async function createThreat(threat: Omit<Threat, 'id' | 'created_at'>): Promise<Threat | null> {
  const { data, error } = await supabase
    .from('threats')
    .insert(threat)
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error creating threat:', error);
    return null;
  }
  return data;
}

// Phishing scan operations
export async function getPhishingScans(userId?: string): Promise<PhishingScan[]> {
  let query = supabase
    .from('phishing_scans')
    .select('*')
    .order('scanned_at', { ascending: false });

  if (userId) {
    query = query.eq('user_id', userId);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching phishing scans:', error);
    return [];
  }
  return Array.isArray(data) ? data : [];
}

export async function createPhishingScan(
  scan: Omit<PhishingScan, 'id' | 'scanned_at'>
): Promise<PhishingScan | null> {
  const { data, error } = await supabase
    .from('phishing_scans')
    .insert(scan)
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error creating phishing scan:', error);
    return null;
  }
  return data;
}

// Malware scan operations
export async function getMalwareScans(userId?: string): Promise<MalwareScan[]> {
  let query = supabase
    .from('malware_scans')
    .select('*')
    .order('scanned_at', { ascending: false });

  if (userId) {
    query = query.eq('user_id', userId);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching malware scans:', error);
    return [];
  }
  return Array.isArray(data) ? data : [];
}

export async function createMalwareScan(
  scan: Omit<MalwareScan, 'id' | 'scanned_at'>
): Promise<MalwareScan | null> {
  const { data, error } = await supabase
    .from('malware_scans')
    .insert(scan)
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error creating malware scan:', error);
    return null;
  }
  return data;
}

export async function updateMalwareScan(
  id: string,
  updates: Partial<MalwareScan>
): Promise<boolean> {
  const { error } = await supabase
    .from('malware_scans')
    .update(updates)
    .eq('id', id);

  if (error) {
    console.error('Error updating malware scan:', error);
    return false;
  }
  return true;
}

// Vulnerability scan operations
export async function getVulnerabilityScans(userId?: string): Promise<VulnerabilityScan[]> {
  let query = supabase
    .from('vulnerability_scans')
    .select('*')
    .order('scanned_at', { ascending: false });

  if (userId) {
    query = query.eq('user_id', userId);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching vulnerability scans:', error);
    return [];
  }
  return Array.isArray(data) ? data : [];
}

export async function createVulnerabilityScan(
  scan: Omit<VulnerabilityScan, 'id' | 'scanned_at'>
): Promise<VulnerabilityScan | null> {
  const { data, error } = await supabase
    .from('vulnerability_scans')
    .insert(scan)
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error creating vulnerability scan:', error);
    return null;
  }
  return data;
}

export async function updateVulnerabilityScan(
  id: string,
  updates: Partial<VulnerabilityScan>
): Promise<boolean> {
  const { error } = await supabase
    .from('vulnerability_scans')
    .update(updates)
    .eq('id', id);

  if (error) {
    console.error('Error updating vulnerability scan:', error);
    return false;
  }
  return true;
}

// Incident operations
export async function getIncidents(userId?: string): Promise<Incident[]> {
  let query = supabase
    .from('incidents')
    .select('*')
    .order('created_at', { ascending: false });

  if (userId) {
    query = query.eq('user_id', userId);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching incidents:', error);
    return [];
  }
  return Array.isArray(data) ? data : [];
}

export async function createIncident(
  incident: Omit<Incident, 'id' | 'created_at' | 'updated_at'>
): Promise<Incident | null> {
  const { data, error } = await supabase
    .from('incidents')
    .insert(incident)
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error creating incident:', error);
    return null;
  }
  return data;
}

export async function updateIncident(
  id: string,
  updates: Partial<Incident>
): Promise<boolean> {
  const { error } = await supabase
    .from('incidents')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) {
    console.error('Error updating incident:', error);
    return false;
  }
  return true;
}

// Activity log operations
export async function getActivityLogs(userId?: string, limit = 50): Promise<ActivityLog[]> {
  let query = supabase
    .from('activity_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (userId) {
    query = query.eq('user_id', userId);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching activity logs:', error);
    return [];
  }
  return Array.isArray(data) ? data : [];
}

export async function createActivityLog(
  log: Omit<ActivityLog, 'id' | 'created_at'>
): Promise<ActivityLog | null> {
  const { data, error } = await supabase
    .from('activity_logs')
    .insert(log)
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error creating activity log:', error);
    return null;
  }
  return data;
}

// Dashboard stats
export async function getDashboardStats(userId?: string): Promise<DashboardStats> {
  const threats = await getThreats(userId);
  const phishingScans = await getPhishingScans(userId);
  const malwareScans = await getMalwareScans(userId);
  const vulnerabilityScans = await getVulnerabilityScans(userId);

  const activeThreats = threats.filter(t => t.status === 'active').length;
  const resolvedThreats = threats.filter(t => t.status === 'resolved').length;
  const criticalAlerts = threats.filter(t => t.severity === 'critical' && t.status === 'active').length;
  const recentScans = phishingScans.length + malwareScans.length + vulnerabilityScans.length;

  return {
    totalThreats: threats.length,
    activeThreats,
    resolvedThreats,
    recentScans,
    criticalAlerts,
  };
}
