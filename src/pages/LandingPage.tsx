import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Shield,
  Search,
  Activity,
  FileSearch,
  Bug,
  AlertTriangle,
  BarChart3,
  Lock,
  Zap,
  CheckCircle2,
  Mail,
  Phone,
} from 'lucide-react';

export default function LandingPage() {
  const features = [
    {
      icon: Search,
      title: 'Phishing Detection',
      description: 'Analyze suspicious emails and websites to identify phishing attempts in real-time.',
    },
    {
      icon: Activity,
      title: 'Threat Monitoring',
      description: 'Monitor security activities 24/7 with real-time alerts and notifications.',
    },
    {
      icon: Bug,
      title: 'Malware Scanner',
      description: 'Scan files and systems for malware, viruses, and other malicious software.',
    },
    {
      icon: FileSearch,
      title: 'Vulnerability Scanner',
      description: 'Identify security vulnerabilities and get actionable remediation recommendations.',
    },
    {
      icon: AlertTriangle,
      title: 'Incident Reporting',
      description: 'Report and track security incidents with comprehensive management tools.',
    },
    {
      icon: BarChart3,
      title: 'Activity Analytics',
      description: 'Gain insights from detailed logs and visual analytics of security events.',
    },
  ];

  const certifications = [
    { name: 'ISO 27001', icon: Shield },
    { name: 'SOC 2', icon: Lock },
    { name: 'GDPR', icon: CheckCircle2 },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="cyber-grid absolute inset-0 opacity-50" />
        <div className="container relative mx-auto px-4 py-20 xl:py-32">
          <div className="grid gap-8 xl:grid-cols-2 xl:gap-12 items-center">
            <div className="space-y-6 animate-fade-in-up">
              <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
                <Zap className="mr-1 h-3 w-3" />
                Professional-Grade Security
              </Badge>
              <h1 className="text-4xl xl:text-6xl font-bold leading-tight">
                <span className="glow-text">Cybersecurity Platform</span>
                <br />
                <span className="text-muted-foreground">Protect Your Digital Assets</span>
              </h1>
              <p className="text-lg xl:text-xl text-muted-foreground max-w-2xl">
                Comprehensive web-based cybersecurity platform designed to detect cyber threats,
                analyze suspicious activities, and protect your data with real-time monitoring.
              </p>
              <div className="flex flex-col @sm:flex-row gap-4">
                <Button asChild size="lg" className="glow-border">
                  <Link to="/signup">Get Started</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-primary/30">
                  <Link to="/login">Sign In</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
              <img
                src="https://miaoda-site-img.s3cdn.medo.dev/images/5cf23d66-e72e-4e76-bacd-d5187ba89d1d.jpg"
                alt="Cybersecurity shield protection"
                className="relative rounded-lg border border-primary/20 glow-border w-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16 xl:py-24">
        <div className="text-center mb-12 xl:mb-16 space-y-4">
          <h2 className="text-3xl xl:text-4xl font-bold glow-text">Core Security Features</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional-grade security tools accessible through an intuitive dashboard interface
          </p>
        </div>
        <div className="grid gap-6 @md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-primary/20 hover:border-primary/40 transition-all hover:glow-border group"
            >
              <CardHeader>
                <div className="mb-4 inline-flex p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Platform Showcase */}
      <section className="bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4 py-16 xl:py-24">
          <div className="grid gap-12 xl:gap-16 items-center">
            <div className="grid @md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h2 className="text-3xl xl:text-4xl font-bold glow-text">
                  Real-Time Threat Detection
                </h2>
                <p className="text-lg text-muted-foreground">
                  Monitor security activities in real-time with advanced threat detection algorithms.
                  Get instant alerts and actionable insights to protect your systems.
                </p>
                <ul className="space-y-3">
                  {['24/7 Monitoring', 'Instant Alerts', 'Advanced Analytics', 'Threat Intelligence'].map(
                    (item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                        <span>{item}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
              <div className="relative">
                <img
                  src="https://miaoda-site-img.s3cdn.medo.dev/images/848a9e8e-429e-4f7b-afdb-6e8b1807f7ba.jpg"
                  alt="Cyber threat detection dashboard"
                  className="rounded-lg border border-primary/20 glow-border w-full"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Certifications */}
      <section className="container mx-auto px-4 py-16 xl:py-24">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl xl:text-4xl font-bold glow-text">Security & Compliance</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by organizations worldwide with industry-leading security certifications
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          {certifications.map((cert) => (
            <Card key={cert.name} className="border-primary/20 w-40">
              <CardContent className="flex flex-col items-center justify-center p-6 space-y-2">
                <cert.icon className="h-8 w-8 text-primary" />
                <span className="font-semibold">{cert.name}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary/5 border-y border-primary/20">
        <div className="container mx-auto px-4 py-16 xl:py-24">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <h2 className="text-3xl xl:text-4xl font-bold glow-text">
              Ready to Secure Your Digital Assets?
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of organizations protecting their systems with our platform
            </p>
            <div className="flex flex-col @sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="glow-border">
                <Link to="/signup">Get Started Free</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary/30">
                <Link to="/login">Sign In</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="container mx-auto px-4 py-12">
          <div className="grid gap-8 @md:grid-cols-2 xl:grid-cols-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">CyberSec</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Professional-grade cybersecurity platform for threat detection and protection.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold">Platform</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link to="/login" className="hover:text-primary transition-colors">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-primary transition-colors">
                    Tools
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-primary transition-colors">
                    Analytics
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Documentation</li>
                <li>API Reference</li>
                <li>Security Blog</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold">Contact</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  support@cybersec.com
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  +1 (555) 123-4567
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2025 Cybersecurity Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
