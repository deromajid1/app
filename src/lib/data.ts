import type { BlockList, Schedule, UsageStat } from './types';

export const blockLists: BlockList[] = [
  {
    id: '1',
    name: 'Social Media',
    description: 'All distracting social media websites.',
    websites: [
      { id: 'w1', url: 'facebook.com', category: 'Social Media' },
      { id: 'w2', url: 'twitter.com', category: 'Social Media' },
      { id: 'w3', url: 'instagram.com', category: 'Social Media' },
      { id: 'w4', url: 'reddit.com', category: 'Social Media' },
    ],
  },
  {
    id: '2',
    name: 'News & Entertainment',
    description: 'News sites and video streaming platforms.',
    websites: [
      { id: 'w5', url: 'cnn.com', category: 'News' },
      { id: 'w6', url: 'nytimes.com', category: 'News' },
      { id: 'w7', url: 'youtube.com', category: 'Entertainment' },
      { id: 'w8', url: 'netflix.com', category: 'Entertainment' },
    ],
  },
];

export const schedules: Schedule[] = [
  {
    id: 's1',
    name: 'Work Hours',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    startTime: '09:00',
    endTime: '17:00',
    enabled: true,
  },
  {
    id: 's2',
    name: 'Weekend Digital Detox',
    days: ['Sat', 'Sun'],
    startTime: '10:00',
    endTime: '18:00',
    enabled: false,
  },
];

export const usageStats: UsageStat[] = [
  { websiteUrl: 'facebook.com', blockedDuration: 480, unblockedCount: 3 },
  { websiteUrl: 'twitter.com', blockedDuration: 240, unblockedCount: 5 },
  { websiteUrl: 'youtube.com', blockedDuration: 720, unblockedCount: 1 },
  { websiteUrl: 'reddit.com', blockedDuration: 300, unblockedCount: 8 },
  { websiteUrl: 'netflix.com', blockedDuration: 120, unblockedCount: 0 },
];
