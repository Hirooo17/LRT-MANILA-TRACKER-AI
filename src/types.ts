export type TabType = 'home' | 'map' | 'stations' | 'tools';

export type ReportCategory = 'crowd' | 'delay' | 'facility' | 'service';

export interface UserLocation {
  status: 'idle' | 'requesting' | 'granted' | 'denied' | 'unsupported' | 'error';
  latitude?: number;
  longitude?: number;
  accuracy?: number;
  requestedAt?: string;
  error?: string;
}

export interface CommunityReportInput {
  locationLabel: string;
  latitude?: number;
  longitude?: number;
  accuracy?: number;
  category: ReportCategory;
  value: string;
}

export interface CommunityReport extends CommunityReportInput {
  id: string;
  submittedAt: string;
}

export interface CommunityUpdate {
  key: string;
  locationLabel: string;
  latitude?: number;
  longitude?: number;
  accuracy?: number;
  category: ReportCategory;
  label: string;
  value: string;
  count: number;
  needed: number;
  verified: boolean;
  lastReportedAt: string;
}
