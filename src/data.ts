import { Calculator, LayoutDashboard, Map, Route, Waypoints, Wrench } from 'lucide-react';
import { ReportCategory, TabType } from './types';

export const navItems: Array<{
  id: TabType;
  label: string;
  description: string;
  icon: typeof LayoutDashboard;
}> = [
  { id: 'home', label: 'Dashboard', description: 'Location and community status', icon: LayoutDashboard },
  { id: 'map', label: 'Live Map', description: 'Your location only', icon: Map },
  { id: 'stations', label: 'Reports', description: 'Verified and pending updates', icon: Waypoints },
  { id: 'tools', label: 'Report', description: 'Submit a voluntary update', icon: Wrench },
];

export const consensusThreshold = 10;

export const reportCategories: Array<{
  id: ReportCategory;
  label: string;
  help: string;
  options: string[];
}> = [
  {
    id: 'crowd',
    label: 'Crowd level',
    help: 'What you can personally see near you',
    options: ['Light', 'Moderate', 'High', 'Very high'],
  },
  {
    id: 'delay',
    label: 'Train delay',
    help: 'Observed delay from your current station or platform',
    options: ['On time', 'Minor delay', 'Major delay', 'No train movement'],
  },
  {
    id: 'facility',
    label: 'Facility status',
    help: 'Elevator, escalator, ticketing, or restroom condition',
    options: ['All good', 'Elevator issue', 'Ticketing issue', 'Restroom issue'],
  },
  {
    id: 'service',
    label: 'Service condition',
    help: 'Station access or operating condition',
    options: ['Normal operations', 'Slow boarding', 'Skip-stop observed', 'Station access issue'],
  },
];

export const quickTools = [
  { label: 'Submit report', tab: 'tools' as TabType, icon: Calculator },
  { label: 'View reports', tab: 'stations' as TabType, icon: Route },
  { label: 'Open location map', tab: 'map' as TabType, icon: Map },
];
