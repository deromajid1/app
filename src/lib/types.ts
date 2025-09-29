export type Website = {
  id: string;
  url: string;
  category:
    | 'Social Media'
    | 'News'
    | 'Shopping'
    | 'Entertainment'
    | 'Productivity'
    | 'Other';
};

export type BlockList = {
  id: string;
  name: string;
  description: string;
  websites: Website[];
};

export type Schedule = {
  id: string;
  name: string;
  days: ('Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun')[];
  startTime: string;
  endTime: string;
  enabled: boolean;
};

export type UsageStat = {
  websiteUrl: string;
  blockedDuration: number; // in minutes
  unblockedCount: number;
};
