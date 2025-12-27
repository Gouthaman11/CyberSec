import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Activity, AlertTriangle, Bell, BellOff, RefreshCw } from 'lucide-react';
import { getThreats } from '@/db/api';
import { useAuth } from '@/contexts/AuthContext';
import type { Threat } from '@/types/types';

export default function ThreatMonitoringPage() {
  const { user, profile } = useAuth();
  const [threats, setThreats] = useState<Threat[]>([]);
  const [loading, setLoading] = useState(true);
  const [alertsEnabled, setAlertsEnabled] = useState(true);

  const fetchThreats = async () => {
    if (!user) return;
    
    setLoading(true);
    const isAdmin = profile?.role === 'admin';
    const userId = isAdmin ? undefined : user.id;
    const data = await getThreats(userId);
    setThreats(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchThreats();
  }, [user, profile]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-destructive text-destructive-foreground';
      case 'high':
        return 'bg-warning text-warning-foreground';
      case 'medium':
        return 'bg-info text-info-foreground';
      case 'low':
        return 'bg-success text-success-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-destructive text-destructive-foreground';
      case 'investigating':
        return 'bg-warning text-warning-foreground';
      case 'resolved':
        return 'bg-success text-success-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const activeThreats = threats.filter(t => t.status === 'active');
  const criticalThreats = threats.filter(t => t.severity === 'critical' && t.status === 'active');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold glow-text">Threat Monitoring</h1>
          <p className="text-muted-foreground">Real-time security threat detection and alerts</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setAlertsEnabled(!alertsEnabled)}
            className="border-primary/30"
          >
            {alertsEnabled ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={fetchThreats}
            disabled={loading}
            className="border-primary/30"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 @md:grid-cols-3">
        <Card className="border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Threats
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{threats.length}</div>
          </CardContent>
        </Card>

        <Card className="border-destructive/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Threats
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-destructive">{activeThreats.length}</div>
          </CardContent>
        </Card>

        <Card className="border-warning/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Critical Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">{criticalThreats.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Alert Status */}
      {alertsEnabled && criticalThreats.length > 0 && (
        <Alert variant="destructive" className="animate-pulse-glow">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            {criticalThreats.length} critical threat{criticalThreats.length > 1 ? 's' : ''} detected! Immediate action required.
          </AlertDescription>
        </Alert>
      )}

      {/* Threat Feed */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle>Live Threat Feed</CardTitle>
          <CardDescription>Real-time security threats and alerts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {loading ? (
              <div className="text-center py-8">
                <RefreshCw className="h-8 w-8 animate-spin mx-auto text-primary" />
                <p className="text-muted-foreground mt-2">Loading threats...</p>
              </div>
            ) : threats.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Activity className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No threats detected</p>
              </div>
            ) : (
              threats.map((threat) => (
                <div
                  key={threat.id}
                  className="flex items-start justify-between p-4 rounded-lg border border-border hover:border-primary/40 transition-colors"
                >
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <AlertTriangle className="h-5 w-5 text-warning shrink-0" />
                      <p className="font-medium">{threat.threat_type}</p>
                      <Badge className={getSeverityColor(threat.severity)}>
                        {threat.severity}
                      </Badge>
                      <Badge className={getStatusColor(threat.status)}>
                        {threat.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{threat.description}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>Source: {threat.source}</span>
                      <span>•</span>
                      <span>{new Date(threat.detected_at).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Alert Configuration */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle>Alert Configuration</CardTitle>
          <CardDescription>Manage your notification preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <div>
              <p className="font-medium">Real-time Alerts</p>
              <p className="text-sm text-muted-foreground">Receive instant notifications for threats</p>
            </div>
            <Button
              variant={alertsEnabled ? 'default' : 'outline'}
              onClick={() => setAlertsEnabled(!alertsEnabled)}
            >
              {alertsEnabled ? 'Enabled' : 'Disabled'}
            </Button>
          </div>
          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
            <div>
              <p className="font-medium">Email Notifications</p>
              <p className="text-sm text-muted-foreground">Get threat summaries via email</p>
            </div>
            <Button variant="outline">Configure</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
