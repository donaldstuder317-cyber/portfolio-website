import type { ComponentType } from 'react';

import {
  CapIcon,
  ChatIcon,
  CodeIcon,
  FlagIcon,
  TerminalIcon,
  UsersIcon,
  WrenchIcon,
  type AboutIconProps,
} from '@/components/icons/about';

export const aboutBio = [
  'Hi, I’m Donald Studer. I’m a Junior Full-Stack Developer and transitioning U.S. Army veteran with an active SECRET clearance. Currently, I’m halfway through my A.S. in Computer Science.',
  'Before moving into software, I spent over nine years in time-critical logistics and dispatch. Some of my career highlights before the military include spearheading a six-person team through major logistics transitions from analog radios to digital dispatch platforms at a high-volume Fortune 500 company, as well as operating as a small fleet owner in the transportation industry, in charge of my own logistics, maintenance, and freight dispatches.',
  'Leadership, Time-Critical Execution, and Attention to Detail are a few of my valued traits that I try to include in every work environment. Currently, I hold COITB certificates in React, SQL, JavaScript, and HTML/CSS.',
];

export const certifications = ['React', 'SQL', 'JavaScript', 'HTML/CSS'];

export const profileBadges = [
  { label: '9+ Yrs Logistics & Dispatch', icon: 'clock' },
  { label: 'U.S. Army Veteran', icon: 'star' },
  { label: 'Killeen, TX • Remote / Hybrid', icon: 'pin' },
] as const;

export const clearance = {
  title: 'Active SECRET Security Clearance',
  meta: [
    'U.S. Department of Defense',
    'Aug 2024 – Feb 2027',
    'U.S. Army (88M / Orderly Room Clerk)',
  ],
  description:
    'Cleared and ready for defense, government-contracting, and security-sensitive engineering teams. Experienced applying security-first principles including Row Level Security (RLS), authentication, and server-side Edge Functions.',
};

export type EducationItem = {
  Icon: ComponentType<AboutIconProps>;
  period: string;
  title: string;
  org: string;
  description: string;
  tags: string[];
  /** Percent complete, for programs still in progress. */
  progress?: number;
};

export const education: EducationItem[] = [
  {
    Icon: CapIcon,
    period: 'Expected Spring 2028',
    title: 'A.S., Computer Science',
    org: 'Central Texas College, Killeen, TX',
    description:
      'Core CS fundamentals, algorithms, data structures, and software engineering.',
    tags: [],
    progress: 50,
  },
  {
    Icon: CodeIcon,
    period: 'Oct 2026 – Jan 2027',
    title: 'Full-Stack Immersive Cohort',
    org: 'Code Platoon',
    description:
      'Intensive veteran-focused full-stack engineering program covering relational databases, RESTful back-ends, and modern front-end architecture.',
    tags: ['Python', 'JavaScript', 'React.js', 'Django'],
  },
  {
    Icon: TerminalIcon,
    period: 'Jun 2026 – Sep 2026',
    title: 'Full-Stack Immersive Cohort',
    org: 'ERA Solutions',
    description:
      'Hands-on software development cohort focused on responsive UI engineering, modern JavaScript fundamentals, and component-driven React apps.',
    tags: ['HTML/CSS', 'JavaScript', 'React.js'],
  },
];

export type Strength = {
  Icon: ComponentType<AboutIconProps>;
  title: string;
  description: string;
};

export const strengths: Strength[] = [
  {
    Icon: WrenchIcon,
    title: 'Problem-Solving',
    description:
      'Resolving complex routing anomalies, debugging full-stack architectures, and replacing manual bottlenecks with reliable digital systems.',
  },
  {
    Icon: ChatIcon,
    title: 'Communication',
    description:
      'Coordinating cleanly across corporate dispatch, military leadership, and cross-functional engineering teams.',
  },
  {
    Icon: FlagIcon,
    title: 'Leadership',
    description:
      'Spearheaded a 6-person team through an analog-to-digital dispatch transition and managed independent small-fleet operations.',
  },
  {
    Icon: UsersIcon,
    title: 'Independent & Team Collaboration',
    description:
      'Proven self-starter as a former fleet owner who thrives equally in high-tempo team deployments and agile squads.',
  },
];
