import hoClogo from '@/assets/experience/hoc_logo.jpeg';

/*
 * Fields
 *   advancement  Minecraft advancement name (toast heading under the map node, and "Advancement made" on the detail screen)
 *   nodeLabel    Toast body text under the map node (e.g. "House of Code Internship")
 *   shortDate    Compact date shown under the node
 *   start / end  ISO dates (YYYY-MM-DD). Drive the XP bar: see getXpProgress()
 *   highlights   Up to 3 headline numbers [{ value, label }] shown at the top of the detail screen
 *   description  Short, scannable bullets (shown by default)
 *   details      Full-length write-up (shown behind "Read more")
 *   linkedIn     Per-internship link; null hides the button
 */
export const experienceData = [
  {
    id: 'hoc',
    advancement: 'Stone Age',
    nodeLabel: 'House of Code Internship',
    shortDate: 'Jun - Jul 2025',
    title: 'Software Developer - Trainee (Internship)',
    role: 'Software Developer - Trainee',
    company: 'House of Code (India) Pvt. Ltd.',
    companyLogo: hoClogo,
    date: '16 June 2025 - 11 July 2025',
    start: '2025-06-16',
    end: '2025-07-11',
    type: 'Hybrid',
    location: 'Mumbai, India',
    highlights: [
      { value: '6', label: 'Employee Portal modules built or improved' },
      { value: 'CRUD', label: 'with role-based access and views' },
      { value: 'Live', label: 'deployed to the internal workforce' }
    ],
    description: [
      'Added add/edit/delete, role-based access and role-specific views to WFO Exemptions.',
      'Built WFO Requirements with dynamic forms, grid editing and validation.',
      'Developed the Holiday Calendar and Quick Links features.',
      'Designed tenure and period eligibility filtering for RnR Nominations.',
      'Improved Leave Records and fixed Team Goal Sheet comparisons.'
    ],
    details: [
      'WFO Exemptions: added add/edit/delete, admin-only modification and different views for different roles.',
      'WFO Requirements: built a module for admins to set each employee\'s office attendance percentage, with dynamic forms, grid editing and validation.',
      'Holiday Calendar: wrote the backend logic to configure, manage and display yearly holidays.',
      'Quick Links: implemented inline validation, notification feedback and custom form components.',
      'RnR Nominations: designed eligibility filtering that validates nominations against tenure and period rules.',
      'Leave Records: added year-wise filtering and a consolidated leave summary.',
      'Team Goal Sheets: debugged the workflow and SQL to make month-wise comparisons accurate.'
    ],
    techStack: [
      'ASP.NET Core',
      'C#',
      'Angular',
      'TypeScript',
      'JavaScript',
      'HTML/CSS',
      'SQL',
      'DevExtreme',
      'REST APIs'
    ],
    linkedIn: 'https://www.linkedin.com/feed/update/urn:li:activity:7365595563913883650/',
    presentation: null,
    offerLetter: null,
    certificate: null
  },
  {
    id: 'hoc2',
    advancement: 'Getting an Upgrade',
    nodeLabel: 'House of Code Internship',
    shortDate: 'May - Jul 2026',
    title: 'Software Developer - Trainee (Internship)',
    role: 'Software Developer - Trainee',
    company: 'House of Code (India) Pvt. Ltd.',
    companyLogo: hoClogo,
    date: '29 May 2026 - 10 July 2026',
    start: '2026-05-29',
    end: '2026-07-10',
    type: 'Hybrid',
    location: 'Mumbai, India',
    highlights: [
      { value: '20+', label: 'scattered modules consolidated' },
      { value: '9', label: 'database entities behind a 6-step wizard' },
      { value: '150+', label: 'commits' }
    ],
    description: [
      'Designed, built and deployed a 6-step New Employee Form across 9 database entities.',
      'Consolidated 20+ scattered modules into unified workflows.',
      'Made the portal responsive on desktop, tablet and mobile.',
      'Replaced biometric-based region logic with country-aware processing.',
      'Fixed role-based access issues and completed the Forgot Password flow.'
    ],
    details: [
      'New Employee Form: designed, developed and deployed a 6-step onboarding wizard, with its data model, REST APIs, input validation, file upload and self-or-admin authorization.',
      'Module consolidation: merged 20+ scattered modules into unified workflows, such as Manage Roster, Manage Employees and Application Settings.',
      'Responsive design: reworked Administration, Attendance, Onboarding, Performance, Resource Allocation and more for tablet and mobile.',
      'Country-aware attendance: added a Country field and replaced biometric-ID region detection across the frontend, backend, stored procedures and business logic.',
      'Access and security: corrected module visibility for the Accounts role, completed the Forgot Password flow and logged reset emails in the audit trail.',
      'Reliability: made RnR PDF generation consistent across environments, fixed stale announcement updates and standardised 23 page titles.',
      'Team work: testing, bug triaging, setup documentation and pull request reviews in an Agile team.'
    ],
    techStack: [
      'ASP.NET Core',
      'C#',
      'Angular',
      'TypeScript',
      'SQL Server',
      'Entity Framework Core',
      'AutoMapper',
      'REST APIs',
      'DevExtreme',
      'Git'
    ],
    // TODO: add the LinkedIn post for this internship; the button stays hidden while this is null.
    linkedIn: null,
    presentation: null,
    offerLetter: null,
    certificate: null
  }
];

/** Player level = number of internships. Adding or removing an entry moves it by 1. */
export const getLevel = (data = experienceData) => data.length;

/** The bar never fills completely: there is always a next level to reach. */
export const XP_MAX = 0.9;

/**
 * XP bar fill (0..XP_MAX) = how far through the most recent internship we are.
 * Ongoing internship: elapsed / total. Finished (or no dates): XP_MAX.
 * Not started yet: empty.
 */
export const getXpProgress = (data = experienceData, now = new Date()) => {
  const raw = rawProgress(data, now);
  return Math.min(raw, 1) * XP_MAX;
};

const rawProgress = (data, now) => {
  const latest = data
    .filter((e) => e.start && e.end)
    .sort((a, b) => new Date(b.end) - new Date(a.end))[0];
  if (!latest) return data.length ? 1 : 0;
  const start = new Date(latest.start).getTime();
  const end = new Date(latest.end).getTime();
  const t = now.getTime();
  if (t <= start) return 0;
  if (t >= end) return 1;
  return (t - start) / (end - start);
};
