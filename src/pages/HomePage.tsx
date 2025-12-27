import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Shield,
  Search,
  Activity,
  Bug,
  FileSearch,
  AlertTriangle,
  BarChart3,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export default function HomePage() {
  const { profile } = useAuth();

  const tools = [
    {
      icon: Search,
      title: 'Phishing Detection',
      description: 'Analyze suspicious emails and URLs',
      path: '/tools/phishing-detection',
      color: 'text-primary',
    },
    {
      icon: Activity,
      title: 'Threat Monitoring',
      description: 'Real-time threat alerts and monitoring',
      path: '/tools/threat-monitoring',
      color: 'text-secondary',
    },
    {
      icon: Bug,
      title: 'Malware Scanner',
      description: 'Scan files for malicious software',
      path: '/tools/malware-scanner',
      color: 'text-destructive',
    },
    {
      icon: FileSearch,
      title: 'Vulnerability Scanner',
      description: 'Identify system vulnerabilities',
      path: '/tools/vulnerability-scanner',
      color: 'text-warning',
    },
    {
      icon: AlertTriangle,
      title: 'Incident Reporting',
      description: 'Report and track security incidents',
      path: '/tools/incident-reporting',
      color: 'text-primary',
    },
    {
      icon: BarChart3,
      title: 'Activity Logs',
      description: 'View detailed activity analytics',
      path: '/tools/activity-logs',
      color: 'text-secondary',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="relative overflow-hidden rounded-lg border border-primary/20 bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-8 glow-border">
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-3">
            <Shield className="h-10 w-10 text-primary animate-pulse-glow" />
            <div>
              <h1 className="text-3xl font-bold glow-text">
                Welcome back{profile?.email ? `, ${profile.email.split('@')[0]}` : ''}!
              </h1>
              <p className="text-muted-foreground">
                Your security command center is ready
              </p>
            </div>
          </div>
        </div>
        <div className="cyber-grid absolute inset-0 opacity-30" />
      </div>

      {/* Quick Access Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Security Tools</h2>
            <p className="text-muted-foreground">Quick access to all security features</p>
          </div>
          <Button asChild variant="outline" className="border-primary/30">
            <Link to="/dashboard">
              View Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 @md:grid-cols-2 xl:grid-cols-3">
          {tools.map((tool) => (
            <Card
              key={tool.path}
              className="border-primary/20 hover:border-primary/40 transition-all hover:glow-border group cursor-pointer"
            >
              <Link to={tool.path}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div
                      className={`p-3 rounded-lg bg-primary/10 ${tool.color} group-hover:bg-primary/20 transition-colors`}
                    >
                      <tool.icon className="h-6 w-6" />
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <CardTitle className="text-xl">{tool.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{tool.description}</CardDescription>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity Summary */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Your latest security actions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-primary/10">
                  <Activity className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium">System Status</p>
                  <p className="text-sm text-muted-foreground">All systems operational</p>
                </div>
              </div>
              <span className="text-sm text-success">Active</span>
            </div>
            <div className="text-center py-8 text-muted-foreground">
              <p>No recent activity to display</p>
              <Button asChild variant="link" className="mt-2">
                <Link to="/dashboard">Go to Dashboard</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
