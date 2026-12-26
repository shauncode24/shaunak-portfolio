import campusIntel from '@/assets/projects/screenshots/campus_intel.mp4';
import floodAlert from '@/assets/projects/screenshots/flood_alert.mp4';
import nutriflow from '@/assets/projects/screenshots/nutriflow.png';
import zencare from '@/assets/projects/screenshots/zencare.mp4';
import crate from '@/assets/projects/screenshots/crate.mp4';
import altInvest from '@/assets/projects/screenshots/altinvest.mp4';
import ascendence from '@/assets/projects/screenshots/ascendence.mp4';
import polaris from '@/assets/projects/screenshots/polaris.mp4';
import campusIntelImg from '@/assets/projects/posters/campus_intel.jpg';
import floodAlertImg from '@/assets/projects/posters/flood_alert.jpg';
import zencareImg from '@/assets/projects/posters/zencare.jpg';
import crateImg from '@/assets/projects/posters/crate.jpg';
import altInvestImg from '@/assets/projects/posters/altinvest.jpg';
import ascendenceImg from '@/assets/projects/posters/ascendence.jpg';
import polarisImg from '@/assets/projects/posters/polaris.jpg';

export const projectsData = [
{
  "title": "Polaris",
  "technologies": ["React", "FastAPI", "PostgreSQL", "SQLAlchemy", "Groq"],
  "summary": "Turns your resume, GitHub and LeetCode into one verified record, then builds a tailored resume and interview kit for any job, without inventing a claim.",
  "highlights": [
    "Merges resume, GitHub, LeetCode and LinkedIn into one evidence record",
    "Matches any job description against your evidence and flags the gaps",
    "Rewrites resume bullets using only proven facts, with PDF and DOCX export",
    "Builds job-specific interview questions mapped to your own real projects"
  ],
  "why": "Built so job seekers can tailor every application fast, without claiming anything they cannot defend in an interview.",
  "preview": polarisImg,
  "video": polaris,
  "link": "",
  "github": "https://github.com/shauncode24/polaris"
},
{
  "title": "CampusIntel",
  "technologies": ["React", "Node.js", "FastAPI", "Gemini", "Firebase"],
  "summary": "CampusIntel answers campus policy questions from official college documents, showing the source page for each answer and saying so when the documents do not cover it.",
  "highlights": [
    "Every answer points to the document page it came from",
    "Says it does not know when the documents lack an answer",
    "Keeps chat history, saved answers, an FAQ and a document library",
    "Admins upload PDFs, and students can add deadlines to Google Calendar"
  ],
  "why": "Students lose time digging through long policy PDFs; CampusIntel gives quick answers they can check against the official page.",
  "preview": campusIntelImg,
  "video": campusIntel,
  "link": "",
  "github": "https://github.com/shauncode24/campus-intelligence"
},
{
  "title": "Ascendence",
  "technologies": ["React", "TypeScript", "FastAPI", "Supabase", "Tailwind CSS"],
  "summary": "Plan a Master's in the US or Germany in one place: store marks and documents, check eligibility and credits, and track deadlines, costs, applications and visa steps.",
  "highlights": [
    "OCR reads supported scorecards and never overwrites confirmed values",
    "Matches German ECTS credits and topics using rules you type yourself",
    "Per-programme checklists and tasks that close or reopen on their own",
    "Row Level Security keeps each user's data private and isolated"
  ],
  "why": "Applying abroad means a hundred scattered details, so I built one place to track every step, deadline and cost.",
  "preview": ascendenceImg,
  "video": ascendence,
  "link": "",
  "github": "https://github.com/shauncode24/masters-portal"
},
{
  "title": "AltInvest",
  "technologies": ["React", "FastAPI", "MongoDB", "FinBERT", "LightGBM"],
  "summary": "AltInvest tracks crypto and blue-chip NFTs, turning price, news sentiment and risk into one score per asset, shown beside your portfolio, watchlists and price alerts.",
  "highlights": [
    "One 0–100 score blends prediction, news sentiment and risk per asset",
    "VADER and FinBERT score news headlines from RSS feeds and Google News",
    "Track holdings with profit and loss, watchlists and custom alerts",
    "ML outputs are served only when they beat a simple baseline"
  ],
  "why": "Built to replace five scattered tabs with one honest view, showing ML numbers only when they beat a simple baseline.",
  "preview": altInvestImg,
  "video": altInvest,
  "link": "",
  "github": "https://github.com/shayaanamir/AltInvest"
},
{
  "title": "Crate",
  "technologies": ["React", "Vite", "FastAPI", "Spotify Web API", "Gemini API"],
  "summary": "Crate turns pasted text or song files into Spotify playlists. It finds each track, asks you about uncertain matches, and saves the result to a new or existing playlist.",
  "highlights": [
    "Reads messy text, numbered lists, Shazam CSV, and M3U playlists",
    "Ranks live, remix, and karaoke versions lower unless you asked",
    "Asks only when unsure, with options to listen, search, or skip",
    "Flags duplicates and keeps unfinished imports safe across page reloads"
  ],
  "why": "Song lists live in chats, blogs, and exports. Crate turns them into playlists without searching for every track by hand.",
  "preview": crateImg,
  "video": crate,
  "link": "",
  "github": "https://github.com/shauncode24/crate"
},
{
  "title": "FloodAlert",
  "technologies": ["React", "Node.js", "Express", "MongoDB", "Leaflet"],
  "summary": "FloodAlert shows the flood risk for the next 24 hours and why. People can find shelters with room, report damage with photos and follow each report, while administrators publish alerts.",
  "highlights": [
    "Explains each flood risk level using rain forecasts and river flow",
    "Maps shelters, damage reports, alerts and forecast rain in one place",
    "Lets anyone report damage with photos and follow its progress",
    "Keeps safety guides, emergency numbers and checklists available offline"
  ],
  "why": "Built so people can check flood risk, find a shelter with room and report damage, all in one place.",
  "preview": floodAlertImg,
  "video": floodAlert,
  "link": "",
  "github": "https://github.com/shayaanamir/flood-alert-system"
},
{
  "title": "NutriFlow",
  "technologies": ["React", "Express", "PostgreSQL", "Gemini API", "Vite"],
  "summary": "NutriFlow is a meal and workout planner with an Indian food database, letting users plan diets, log food against personal targets and track every set.",
  "highlights": [
    "Food diary compares what you ate against calorie and nutrient targets",
    "Gemini analyses diet plans and fills in foods missing from the database",
    "Suggests dishes to fill remaining protein, fibre or iron for the day",
    "Charts for weight, calories, training volume and your personal records"
  ],
  "why": "Generic trackers miss Indian dishes and household portions, so I built one that understands katoris, rotis and home recipes.",
  "preview": nutriflow,
  "video": "",
  "link": "",
  "github": "https://github.com/shauncode24/Nutriflow"
},
{
  "title": "ZenCare",
  "technologies": ["HTML", "CSS", "JavaScript", "Bootstrap", "Typed.js"],
  "summary": "ZenCare is a mental wellness hub that brings audio therapy, reading, guided breathing, yoga and focus tools into one place, with a path to professional help when needed.",
  "highlights": [
    "Stream calming music and podcasts through built-in Spotify players",
    "Browse books, articles, quotes and video summaries in one reading hub",
    "Follow an animated breathing guide that paces inhale, hold and exhale",
    "Reach yoga courses, a Pomodoro timer and counsellors from the homepage"
  ],
  "why": "Stress and distraction are everywhere, so we built one calm, accessible space where anyone can start looking after their mind.",
  "preview": zencareImg,
  "video": zencare,
  "link": "https://zencare-eta.vercel.app/",
  "github": "https://github.com/Percobain/ZenCare"
}
];
