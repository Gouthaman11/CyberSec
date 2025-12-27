import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Search, Mail, AlertTriangle, CheckCircle2, XCircle, Info } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/db/supabase';
import type { PhishingScan } from '@/types/types';

export default function PhishingDetectionPage() {
  const { user } = useAuth();
  const [scanType, setScanType] = useState<'url' | 'email'>('url');
  const [target, setTarget] = useState('');
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<PhishingScan | null>(null);
  const [error, setError] = useState('');

  const handleScan = async () => {
    if (!target.trim()) {
      setError('Please enter a URL or email content to scan');
      return;
    }

    setError('');
    setScanning(true);
    setResult(null);

    try {
      const { data, error: fnError } = await supabase.functions.invoke('phishing-detection', {
        body: {
          target: target.trim(),
          scan_type: scanType,
          user_id: user?.id,
        },
      });

      if (fnError) {
        const errorMsg = await fnError?.context?.text();
        console.error('Edge function error:', errorMsg || fnError?.message);
        setError('Failed to complete scan. Please try again.');
      } else if (data?.scan) {
        setResult(data.scan);
      } else {
        setError('Scan completed but no results returned');
      }
    } catch (err) {
      console.error('Scan error:', err);
      setError('An error occurred during scanning');
    }

    setScanning(false);
  };

  const getRiskLevel = (score: number) => {
    if (score >= 80) return { level: 'Critical', color: 'bg-destructive text-destructive-foreground' };
    if (score >= 60) return { level: 'High', color: 'bg-warning text-warning-foreground' };
    if (score >= 30) return { level: 'Medium', color: 'bg-info text-info-foreground' };
    return { level: 'Low', color: 'bg-success text-success-foreground' };
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold glow-text">Phishing Detection</h1>
        <p className="text-muted-foreground">Analyze suspicious emails and URLs for phishing attempts</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Scan Target</CardTitle>
              <CardDescription>Enter a URL or email content to analyze</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Tabs value={scanType} onValueChange={(v) => setScanType(v as 'url' | 'email')}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="url">
                    <Search className="mr-2 h-4 w-4" />
                    URL
                  </TabsTrigger>
                  <TabsTrigger value="email">
                    <Mail className="mr-2 h-4 w-4" />
                    Email
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="url" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="url">Website URL</Label>
                    <Input
                      id="url"
                      placeholder="https://example.com"
                      value={target}
                      onChange={(e) => setTarget(e.target.value)}
                      disabled={scanning}
                      className="border-primary/30"
                    />
                  </div>
                </TabsContent>
                <TabsContent value="email" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Content</Label>
                    <Textarea
                      id="email"
                      placeholder="Paste email content here..."
                      value={target}
                      onChange={(e) => setTarget(e.target.value)}
                      disabled={scanning}
                      className="border-primary/30 min-h-[150px]"
                    />
                  </div>
                </TabsContent>
              </Tabs>

              {error && (
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button onClick={handleScan} disabled={scanning} className="w-full">
                {scanning ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                    Scanning...
                  </>
                ) : (
                  <>
                    <Search className="mr-2 h-4 w-4" />
                    Start Scan
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {result && (
            <Card className="border-primary/20 mt-6 animate-fade-in-up">
              <CardHeader>
                <CardTitle>Scan Results</CardTitle>
                <CardDescription>Analysis completed</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-6 rounded-lg bg-muted/50 border border-border">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Risk Score</p>
                    <p className="text-4xl font-bold">{result.risk_score}/100</p>
                  </div>
                  <div className="text-right space-y-2">
                    <Badge className={getRiskLevel(result.risk_score).color}>
                      {getRiskLevel(result.risk_score).level} Risk
                    </Badge>
                    {result.is_phishing ? (
                      <div className="flex items-center gap-2 text-destructive">
                        <XCircle className="h-5 w-5" />
                        <span className="font-medium">Phishing Detected</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-success">
                        <CheckCircle2 className="h-5 w-5" />
                        <span className="font-medium">Appears Safe</span>
                      </div>
                    )}
                  </div>
                </div>

                {result.details && (
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">Analysis Details</h3>
                      <p className="text-sm text-muted-foreground">
                        {(result.details as { analysis?: string }).analysis}
                      </p>
                    </div>

                    {(result.details as { findings?: string[] }).findings && (
                      <div>
                        <h3 className="font-semibold mb-2">Findings</h3>
                        <ul className="space-y-2">
                          {((result.details as { findings?: string[] }).findings || []).map((finding, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm">
                              <AlertTriangle className="h-4 w-4 text-warning mt-0.5 shrink-0" />
                              <span>{finding}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <Alert>
                      <Info className="h-4 w-4" />
                      <AlertDescription>
                        {(result.details as { recommendation?: string }).recommendation}
                      </AlertDescription>
                    </Alert>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="space-y-2">
                <h4 className="font-medium">URL Analysis</h4>
                <p className="text-muted-foreground">
                  Examines domain reputation, SSL certificates, and suspicious patterns
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">Email Analysis</h4>
                <p className="text-muted-foreground">
                  Checks for phishing indicators, suspicious links, and social engineering tactics
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">Risk Scoring</h4>
                <p className="text-muted-foreground">
                  Provides a comprehensive risk score based on multiple security factors
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>• Always verify sender email addresses</p>
              <p>• Look for spelling and grammar errors</p>
              <p>• Hover over links before clicking</p>
              <p>• Be cautious of urgent requests</p>
              <p>• Never share sensitive information via email</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
