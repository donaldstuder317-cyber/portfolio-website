export type Project = {
  /** Two-digit label shown in the card's top-left corner. */
  id: string;
  /** Short name used on the home page cards. */
  name: string;
  /** Full name used on the Projects page. */
  fullName: string;
  /** One-line summary shown on the home page cards. */
  description: string;
  /** Long-form write-up shown on the Projects page. */
  overview: string;
  /** Key engineering ideas, listed after the overview. */
  coreConcepts: string[];
  /** A path under /public, or null to render the "Coming Soon" placeholder. */
  image: string | null;
  /** Screenshots shown on the Projects page, each with its own alt text. */
  gallery: { src: string; alt: string }[];
  /** External link, or null while the project is unreleased. */
  url: string | null;
  /** Tailwind gradient classes, drawn from the palette (see docs/spec.md). */
  accent: string;
};

export const projects: Project[] = [
  {
    id: '01',
    name: 'BookWorm',
    fullName: 'BookWorm',
    description: 'Book Discovery App with Ratings and a Personal Library',
    overview:
      'BookWorm is a Netflix-style book discovery and personal library web application built with React, Vite, and Supabase. Public visitors can browse books by genre, search by title, load additional results dynamically, and read community reading logs on dedicated book detail pages. Authenticated users can manage a private personal library with reading statuses and perform full CRUD operations on their own logs, with database-level rules ensuring logs only exist for books currently in the user’s library. All Google Books API requests are routed through Supabase Edge Functions to keep API keys hidden from the client, while Row Level Security (RLS) enforces strict separation between private libraries and publicly readable logs.',
    coreConcepts: [
      'Row Level Security (RLS)',
      'Server-Side API Proxying (Edge Functions)',
      'Secrets Management',
      'Relational Data Modeling & Cascading Deletes',
      'Client-Side Routing & Pagination',
    ],
    image: '/images/bookworm.png',
    gallery: [
      {
        src: '/images/bookworm.png',
        alt: 'BookWorm home page with a book carousel',
      },
      {
        src: '/images/bookworm-library.png',
        alt: 'BookWorm personal library shown as a bookshelf of book spines',
      },
    ],
    url: 'https://bookworm-gold.vercel.app/',
    accent: 'from-pacific-cyan/30 via-blue-slate/10 to-transparent',
  },
  {
    id: '02',
    name: 'FleetLog',
    fullName: 'FleetLog Mini',
    description: 'Fleet Maintenance Logbook with Service Alerts and Exports',
    overview:
      'FleetLog Mini is a multi-user fleet maintenance logbook built with React, TypeScript, Tailwind CSS, and Supabase PostgreSQL. Authenticated users manage their own private fleets—monitoring asset service statuses, logging completed maintenance, tracking faults, adjusting schedule intervals, and exporting maintenance histories to CSV or PDF. The application enforces strict business rules and data ownership at the database layer using PostgreSQL Row Level Security, composite foreign keys, and security invoker RPC functions that automatically recalculate or roll back schedules when entries are edited or deleted. It also emphasizes engineering discipline through pre-commit secret-scanning hooks, mocked unit tests, and Playwright end-to-end tests running against an in-memory RLS-simulated fixture.',
    coreConcepts: [
      'Multi-Tenant Data Isolation (RLS)',
      'Database-Enforced Business Logic (RPCs)',
      'Automated Testing (Unit & Playwright E2E)',
      'Git Pre-Commit Security Hooks',
      'Client-Side Data Export (CSV/PDF)',
    ],
    image: '/images/fleetlog.png',
    gallery: [
      {
        src: '/images/fleetlog-asset-detail.png',
        alt: 'FleetLog Mini asset page with odometer and maintenance schedule',
      },
      {
        src: '/images/fleetlog-dashboard.png',
        alt: 'FleetLog Mini dashboard with service status counts and filters',
      },
    ],
    url: 'https://fleetlogmini.vercel.app/',
    accent: 'from-blue-slate/40 via-pacific-cyan/10 to-transparent',
  },
  {
    id: '03',
    name: 'BoondockBase',
    fullName: 'BoondockBase',
    description:
      'Off-grid dispersed camping, public-land ownership verification, and a vehicle-specific gear loadout planner.',
    overview:
      'BoondockBase is an off-grid dispersed camping, public-land verification, and vehicle-specific gear loadout planner built with Django REST Framework, React, PostgreSQL, Redis, and Leaflet. Users can scout locations on an interactive topographic map, save basecamps, drop private map pins, and manage custom or preset packing checklists alongside 7-day weather and freeze/wind advisories. To prevent client-side spoofing and protect upstream services, the Django backend proxies and caches all third-party API calls (Open-Meteo, USGS PAD-US, and OpenStreetMap) through Redis with rate-limiting and fallback endpoints. The architecture emphasizes production security and reliability through HttpOnly JWT cookie authentication, CSRF protection, Docker containerization behind Nginx and Gunicorn, OpenAPI schema validation, and GitHub Actions CI pipelines.',
    coreConcepts: [
      'HttpOnly Cookie JWT & CSRF Protection',
      'Server-Side Caching & Rate Limiting (Redis)',
      'Containerized Reverse-Proxy Architecture (Docker/Nginx)',
      'OpenAPI Documentation & CI/CD Pipelines',
      'WCAG Accessibility & Error Boundaries',
    ],
    image: '/images/boondockbase.png',
    gallery: [
      {
        src: '/images/boondockbase.png',
        alt: 'BoondockBase map search with a dispersed camping site detail card',
      },
      {
        src: '/images/boondockbase-2.png',
        alt: 'BoondockBase basecamp page with a 7-day forecast and weather advisory',
      },
    ],
    url: 'https://boondockbase.duckdns.org/login',
    accent: 'from-iron-grey/50 via-pacific-cyan/20 to-transparent',
  },
  {
    id: '04',
    name: 'Coming Soon: DayZero',
    fullName: 'DayZero',
    description:
      'Early-stage Apocalypse/Large Scale Disaster Response Application.',
    overview:
      'DayZero is an early-stage crisis and grid-down preparedness web application built with React, Vite, Django REST Framework, PostgreSQL, Redis, and Leaflet. Designed for low-connectivity resilience before networks fail, it aggregates live federal hazard feeds (NWS, USGS, NASA EONET) into an “Apocalypse Threat Verifier,” forecasts local solar charging windows using Open-Meteo radiation data, and maps emergency shelters, rally points, and open Wi-Fi hotspots via OpenStreetMap. Authenticated users manage custom bug-out bag inventories, survival skill badges, emergency rally points, and community check-in or barter posts with owner-only JWT permissions. The application bridges live crisis intelligence with offline readiness by caching upstream data in Redis and supporting one-click print-to-paper survival handbooks and evacuation plans.',
    coreConcepts: [
      'Multi-API Aggregation & Redis Caching',
      'Offline-Resilient & Print-to-PDF Architecture',
      'Geospatial Mapping (Leaflet & OpenStreetMap)',
      'JWT Authentication & Owner-Only Permissions',
      'Containerized Cloud Deployment (Docker/AWS EC2)',
    ],
    image: null,
    gallery: [],
    url: null,
    accent: 'from-blue-slate/40 via-iron-grey/30 to-transparent',
  },
];
