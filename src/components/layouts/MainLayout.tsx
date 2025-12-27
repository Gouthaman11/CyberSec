import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import {
  Shield,
  Home,
  LayoutDashboard,
  Search,
  Activity,
  Bug,
  FileSearch,
  AlertTriangle,
  BarChart3,
  Menu,
  LogOut,
  User,
  Settings,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useState } from 'react';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { user, profile, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/landing');
  };

  const navItems = [
    { path: '/home', label: 'Home', icon: Home },
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/tools/phishing-detection', label: 'Phishing Detection', icon: Search },
    { path: '/tools/threat-monitoring', label: 'Threat Monitoring', icon: Activity },
    { path: '/tools/malware-scanner', label: 'Malware Scanner', icon: Bug },
    { path: '/tools/vulnerability-scanner', label: 'Vulnerability Scanner', icon: FileSearch },
    { path: '/tools/incident-reporting', label: 'Incident Reporting', icon: AlertTriangle },
    { path: '/tools/activity-logs', label: 'Activity Logs', icon: BarChart3 },
  ];

  const isActive = (path: string) => location.pathname === path;

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-border">
        <Link to="/home" className="flex items-center gap-2">
          <Shield className="h-8 w-8 text-primary animate-pulse-glow" />
          <div>
            <h1 className="text-xl font-bold glow-text">CyberSec</h1>
            <p className="text-xs text-muted-foreground">Security Platform</p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              isActive(item.path)
                ? 'bg-primary/10 text-primary border border-primary/20'
                : 'hover:bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            <item.icon className="h-5 w-5 shrink-0" />
            <span className="text-sm font-medium">{item.label}</span>
          </Link>
        ))}

        {profile?.role === 'admin' && (
          <>
            <div className="my-4 border-t border-border" />
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive('/admin')
                  ? 'bg-primary/10 text-primary border border-primary/20'
                  : 'hover:bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              <Settings className="h-5 w-5 shrink-0" />
              <span className="text-sm font-medium">Admin Panel</span>
              <Badge className="ml-auto bg-primary/20 text-primary">Admin</Badge>
            </Link>
          </>
        )}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 mb-2">
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">
              {profile?.email?.split('@')[0] || 'User'}
            </p>
            <p className="text-xs text-muted-foreground capitalize">{profile?.role || 'user'}</p>
          </div>
        </div>
        <Button
          variant="outline"
          className="w-full border-primary/30"
          onClick={handleSignOut}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden xl:block w-64 border-r border-border shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Header & Sidebar */}
      <div className="xl:hidden fixed top-0 left-0 right-0 z-50 bg-background border-b border-border">
        <div className="flex items-center justify-between p-4">
          <Link to="/home" className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <span className="font-bold">CyberSec</span>
          </Link>
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="border-primary/30">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-64">
              <SidebarContent />
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="container mx-auto p-6 xl:p-8 mt-16 xl:mt-0">
          {children}
        </div>
      </main>
    </div>
  );
}
