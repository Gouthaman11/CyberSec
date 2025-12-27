export type UserRole = 'user' | 'admin';

export interface Profile {
  id: string;
  email: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export type ThreatSeverity = 'critical' | 'high' | 'medium' | 'low';
export type ThreatStatus = 'active' | 'resolved' | 'investigating';

export interface Threat {
  id: string;
  user_id: string | null;
  threat_type: string;
  severity: ThreatSeverity;
  description: string | null;
  source: string | null;
  status: ThreatStatus;
  detected_at: string;
  resolved_at: string | null;
  created_at: string;
}

export type ScanType = 'url' | 'email';

export interface PhishingScan {
  id: string;
  user_id: string | null;
  scan_type: ScanType;
  target: string;
  risk_score: number;
  is_phishing: boolean;
  details: Record<string, unknown> | null;
  scanned_at: string;
}

export type ScanStatus = 'pending' | 'scanning' | 'completed' | 'failed';

export interface MalwareScan {
  id: string;
  user_id: string | null;
  file_name: string;
  file_size: number | null;
  scan_status: ScanStatus;
  threats_found: number;
  is_malicious: boolean;
  scan_results: Record<string, unknown> | null;
  scanned_at: string;
}

export interface VulnerabilityScan {
  id: string;
  user_id: string | null;
  scan_target: string;
  vulnerabilities_found: number;
  critical_count: number;
  high_count: number;
  medium_count: number;
  low_count: number;
  scan_status: ScanStatus;
  scan_results: Record<string, unknown> | null;
  scanned_at: string;
}

export type IncidentStatus = 'open' | 'investigating' | 'resolved' | 'closed';

export interface Incident {
  id: string;
  user_id: string | null;
  title: string;
  category: string;
  severity: ThreatSeverity;
  description: string;
  status: IncidentStatus;
  attachments: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

export interface ActivityLog {
  id: string;
  user_id: string | null;
  action: string;
  category: string;
  details: Record<string, unknown> | null;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}

export interface DashboardStats {
  totalThreats: number;
  activeThreats: number;
  resolvedThreats: number;
  recentScans: number;
  criticalAlerts: number;
}
