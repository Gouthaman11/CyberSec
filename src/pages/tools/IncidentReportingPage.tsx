import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, CheckCircle2, FileText } from 'lucide-react';
import { createIncident } from '@/db/api';
import { useAuth } from '@/contexts/AuthContext';

export default function IncidentReportingPage() {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [severity, setSeverity] = useState<'critical' | 'high' | 'medium' | 'low'>('medium');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !category || !description.trim()) {
      setError('Please fill in all required fields');
      return;
    }

    setError('');
    setSubmitting(true);
    setSuccess(false);

    const incidentData = {
      user_id: user?.id || null,
      title: title.trim(),
      category,
      severity,
      description: description.trim(),
      status: 'open' as const,
      attachments: null,
    };

    const result = await createIncident(incidentData);

    if (result) {
      setSuccess(true);
      setTitle('');
      setCategory('');
      setSeverity('medium');
      setDescription('');
      setTimeout(() => setSuccess(false), 5000);
    } else {
      setError('Failed to submit incident report');
    }

    setSubmitting(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold glow-text">Incident Reporting</h1>
        <p className="text-muted-foreground">Report and track security incidents</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Submit Incident Report</CardTitle>
              <CardDescription>Provide details about the security incident</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {success && (
                  <Alert className="bg-success/10 border-success/20">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    <AlertDescription className="text-success">
                      Incident report submitted successfully!
                    </AlertDescription>
                  </Alert>
                )}

                {error && (
                  <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="title">Incident Title *</Label>
                  <Input
                    id="title"
                    placeholder="Brief description of the incident"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    disabled={submitting}
                    className="border-primary/30"
                  />
                </div>

                <div className="grid @md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select value={category} onValueChange={setCategory} disabled={submitting}>
                      <SelectTrigger id="category" className="border-primary/30">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="malware">Malware</SelectItem>
                        <SelectItem value="phishing">Phishing</SelectItem>
                        <SelectItem value="data-breach">Data Breach</SelectItem>
                        <SelectItem value="unauthorized-access">Unauthorized Access</SelectItem>
                        <SelectItem value="ddos">DDoS Attack</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="severity">Severity *</Label>
                    <Select value={severity} onValueChange={(v) => setSeverity(v as any)} disabled={submitting}>
                      <SelectTrigger id="severity" className="border-primary/30">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="critical">Critical</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Detailed description of the incident..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    disabled={submitting}
                    className="border-primary/30 min-h-[150px]"
                  />
                </div>

                <Button type="submit" disabled={submitting} className="w-full">
                  {submitting ? (
                    <>
                      <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <FileText className="mr-2 h-4 w-4" />
                      Submit Report
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Reporting Guidelines</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="space-y-2">
                <h4 className="font-medium">Be Specific</h4>
                <p className="text-muted-foreground">
                  Provide as much detail as possible about the incident
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">Include Evidence</h4>
                <p className="text-muted-foreground">
                  Document any relevant logs, screenshots, or files
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">Act Quickly</h4>
                <p className="text-muted-foreground">
                  Report incidents as soon as they are discovered
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Incident Categories</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>• Malware infections</p>
              <p>• Phishing attempts</p>
              <p>• Data breaches</p>
              <p>• Unauthorized access</p>
              <p>• DDoS attacks</p>
              <p>• Other security events</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
