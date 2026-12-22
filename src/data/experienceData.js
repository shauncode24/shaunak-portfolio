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
    role: 'Full Stack Developer Intern',
    company: 'House of Code (India) Pvt. Ltd.',
    companyLogo: hoClogo,
    date: 'June 2025 - July 2025',
    start: '2025-06-01',
    end: '2025-07-31',
    type: 'Hybrid',
    location: 'Mumbai, India',
    highlights: [
      { value: '6', label: 'HR modules built or improved' },
      { value: 'RBAC', label: 'role-based access control' },
      { value: 'SQL', label: 'data consistency fixes' }
    ],
    description: [
      'Added full add/edit/delete and role-based views to the Employee Management module.',
      'Built the WFO Requirements module with dynamic forms, grid editing and validation.',
      'Wrote the SQL-driven backend for the Holiday Calendar module.',
      'Designed tenure-based eligibility filtering for RnR Nominations.',
      'Added year-wise filtering and summaries to Leave Records and Team Goal Sheets.'
    ],
    details: [
      'Enhanced the Employee Management module by implementing full add/edit/delete functionality, role-based access control, and customized role-specific views for WFO Exemptions.',
      'Built the Employee WFO Requirements module with dynamic forms, grid editing, data validation, and access controls using JavaScript, SQL, and backend frameworks.',
      'Developed backend logic for the Holiday Calendar module, enabling configuration, management, and display of holidays with SQL-driven data handling.',
      'Designed eligibility-based filtering workflows for RnR Nominations, implementing tenure and period validation rules within business logic.',
      'Improved Leave Records tracking and Team Goal Sheets modules by enabling year-wise filtering, consolidated summaries, accurate month-wise comparisons, and resolving SQL/data consistency issues.'
    ],
    techStack: [
      'ASP.NET Core',
      'Angular',
      'JavaScript',
      'SQL',
      'C#',
      'DevExtreme',
      'REST APIs',
      'Git'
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
    role: 'Full Stack Developer Intern',
    company: 'House of Code (India) Pvt. Ltd.',
    companyLogo: hoClogo,
    date: 'May 2026 - July 2026',
    start: '2026-05-01',
    end: '2026-07-31',
    type: 'Hybrid',
    location: 'Mumbai, India',
    highlights: [
      { value: '20+', label: 'pages unified into role-aware flows' },
      { value: '9', label: 'database entities in one wizard' },
      { value: '6', label: 'step onboarding wizard' }
    ],
    description: [
      'Merged 20+ fragmented pages into unified, role-aware workflows.',
      'Designed and built a responsive 6-step Employee Onboarding Wizard across 9 database entities.',
      'Built country-aware attendance processing and a secure Forgot Password flow.',
      'Fixed production issues, tuned SQL queries and improved mobile responsiveness.',
      'Shipped through Agile sprints, code reviews and Git-based workflows.'
    ],
    details: [
      'Developed and enhanced multiple enterprise HR modules using ASP.NET Core, Angular, SQL Server, and REST APIs, delivering production-ready features across employee management, attendance, leave tracking, holiday management, and recognition workflows.',
      'Refactored the portal architecture by consolidating 20+ fragmented pages into unified, role-aware workflows, improving navigation, maintainability, and overall user experience across the application.',
      'Designed and built a responsive 6-step Employee Onboarding Wizard integrating 9 database entities, REST APIs, role-based authorization, comprehensive validation, and end-to-end employee profile management.',
      'Implemented business-critical backend logic including country-aware attendance processing, eligibility-based workflows, role-specific access control, dynamic validations, and secure authentication features such as Forgot Password.',
      'Collaborated in an Agile development environment to resolve production issues, optimize SQL queries, improve mobile responsiveness across the platform, and deliver scalable, maintainable solutions through code reviews and Git-based workflows.'
    ],
    techStack: [
      'ASP.NET Core',
      'Angular',
      'C#',
      'SQL Server',
      'Entity Framework Core',
      'REST APIs',
      'JavaScript',
      'TypeScript',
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
