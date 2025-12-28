
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

export type ProblemStatus = 'Pending' | 'In Progress' | 'Resolved';
export type ProblemCategory = 'Safety' | 'Infrastructure' | 'Sanitation' | 'Other';

export interface ProblemReport {
  id: string;
  title: string;
  description: string;
  category: ProblemCategory;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  reporter: string;
  status: ProblemStatus;
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  author: string;
  title: string;
  content: string;
  type: 'Event' | 'Help' | 'LostFound' | 'General';
  createdAt: string;
}

export interface SafetyAlert {
  id: string;
  severity: 'High' | 'Medium' | 'Low';
  message: string;
  timestamp: string;
}
