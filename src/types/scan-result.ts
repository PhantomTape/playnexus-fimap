export interface FimapResult {
  id: string;
  target: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  vulnerabilities: FimapVulnerability[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface FimapVulnerability {
  id: string;
  type: 'LFI' | 'RFI';
  url: string;
  parameter: string;
  payload: string;
  technique: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  proof?: string;
  timestamp: Date;
}

export interface FimapOptions {
  target: string;
  parameter?: string;
  cookie?: string;
  userAgent?: string;
  postData?: string;
  threads?: number;
  timeout?: number;
  followRedirects?: boolean;
  verbose?: boolean;
}

