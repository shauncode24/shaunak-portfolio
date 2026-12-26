/*
 * Education, newest first. Add or remove entries here; the About > Education tab renders the list.
 *   school    Institution name
 *   program   Degree / board and stream
 *   score     Result line (CGPA, percentage), shown in gold
 *   date      Display string
 *   location  City
 *   current   true marks the ongoing one ("In progress")
 */
export const educationData = [
  {
    id: 'kjsce',
    school: 'KJ Somaiya School of Engineering',
    program: 'B.Tech in Computer Engineering',
    score: 'CGPA: 9.67',
    date: 'July 2023 - July 2027',
    location: 'Mumbai, India',
    current: true
  },
  {
    id: 'rnpodar',
    school: 'RN Podar School',
    program: 'CBSE (Science)',
    score: 'Percentage: 89.4%',
    date: 'July 2021 - May 2023',
    location: 'Mumbai, India',
    current: false
  },
  {
    id: 'euro',
    school: 'Euro School, Airoli',
    program: 'IGCSE (Class X)',
    score: 'Percentage: 92.83%',
    date: 'March 2021',
    location: 'Navi Mumbai, India',
    current: false
  }
];
