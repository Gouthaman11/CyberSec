import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import PhishingDetectionPage from './pages/tools/PhishingDetectionPage';
import ThreatMonitoringPage from './pages/tools/ThreatMonitoringPage';
import MalwareScannerPage from './pages/tools/MalwareScannerPage';
import VulnerabilityScannerPage from './pages/tools/VulnerabilityScannerPage';
import IncidentReportingPage from './pages/tools/IncidentReportingPage';
import ActivityLogsPage from './pages/tools/ActivityLogsPage';
import AdminPage from './pages/AdminPage';
import NotFound from './pages/NotFound';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Landing',
    path: '/landing',
    element: <LandingPage />,
    visible: false,
  },
  {
    name: 'Login',
    path: '/login',
    element: <LoginPage />,
    visible: false,
  },
  {
    name: 'Sign Up',
    path: '/signup',
    element: <SignUpPage />,
    visible: false,
  },
  {
    name: 'Home',
    path: '/home',
    element: <HomePage />,
  },
  {
    name: 'Dashboard',
    path: '/dashboard',
    element: <DashboardPage />,
  },
  {
    name: 'Phishing Detection',
    path: '/tools/phishing-detection',
    element: <PhishingDetectionPage />,
  },
  {
    name: 'Threat Monitoring',
    path: '/tools/threat-monitoring',
    element: <ThreatMonitoringPage />,
  },
  {
    name: 'Malware Scanner',
    path: '/tools/malware-scanner',
    element: <MalwareScannerPage />,
  },
  {
    name: 'Vulnerability Scanner',
    path: '/tools/vulnerability-scanner',
    element: <VulnerabilityScannerPage />,
  },
  {
    name: 'Incident Reporting',
    path: '/tools/incident-reporting',
    element: <IncidentReportingPage />,
  },
  {
    name: 'Activity Logs',
    path: '/tools/activity-logs',
    element: <ActivityLogsPage />,
  },
  {
    name: 'Admin',
    path: '/admin',
    element: <AdminPage />,
  },
  {
    name: 'Not Found',
    path: '/404',
    element: <NotFound />,
    visible: false,
  },
];

export default routes;
