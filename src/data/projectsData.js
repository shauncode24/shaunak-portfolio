import campusIntel from '@/assets/projects/screenshots/campus_intel.png';
import floodAlert from '@/assets/projects/screenshots/flood_alert.png';
import nutriflow from '@/assets/projects/screenshots/nutriflow.png';
import zencare from '@/assets/projects/screenshots/zencare.png';
import portfolio from '@/assets/projects/screenshots/portfolio.png';
import crate from '@/assets/projects/screenshots/crate.png';
import altInvest from '@/assets/projects/screenshots/altinvest.png';
// Placeholder demo video, used for every project until each one gets its own
import bragVideo from '@/assets/projects/screenshots/brag.mp4';

export const projectsData = [
    {
        "title": "CampusIntel",
        "technologies": [
            "Gemini API",
            "Vertex AI Embeddings",
            "Firebase Authentication",
            "Firestore",
            "Cloud Storage",
            "Cloud Functions",
            "Firebase Hosting",
            "React",
            "Google Cloud Platform"
        ],
        "description": "CampusIntel is a document-grounded AI platform that centralizes official campus PDFs and uses Retrieval-Augmented Generation (RAG) to deliver citation-backed answers, structured process guidance, and deadline insights to students.",
        "longDescription": "CampusIntel – Campus Intelligence & Knowledge Management Platform is an AI-powered system built to eliminate misinformation and fragmented access to academic information within universities.\n\nInstitutions generate large volumes of critical information such as academic policies, administrative procedures, circulars, and deadline notices. However, this information is scattered across PDFs, portals, and notice boards, forcing students to rely on unofficial sources and leading to confusion and missed deadlines.\n\nCampusIntel solves this by building a centralized intelligence layer over verified institutional documents. Administrators upload official PDFs to Cloud Storage, after which the system extracts text, splits it into meaningful chunks, and generates semantic embeddings using Vertex AI. These embeddings enable efficient semantic retrieval through a Retrieval-Augmented Generation (RAG) pipeline.\n\nWhen a student submits a query, the system converts the query into an embedding, retrieves the most relevant document chunks, and sends them to the Gemini API. The response is generated strictly from retrieved official content and includes citation references, ensuring accuracy and preventing hallucinations.\n\nBeyond question answering, the system includes structured process guidance, automated deadline extraction, role-based dashboards, and analytics to identify frequently misunderstood policies. The project emphasizes correctness, trust, and responsible AI deployment over unnecessary complexity.",
        "features": [
            "Document-Grounded AI Chat – Generates answers strictly from uploaded official PDFs with citation references.",
            "Process Guidance Engine – Converts complex institutional policies into clear, numbered step-by-step instructions.",
            "Automated Deadline Extraction – Identifies important dates from official circulars and displays them as upcoming deadlines.",
            "Role-Based Dashboards – Separate student and admin interfaces with controlled access using Firebase Authentication.",
            "Admin Document Management – Upload, store, and manage official PDFs with metadata tracking.",
            "Analytics Layer – Tracks query patterns to identify frequently asked topics and policy confusion areas."
        ],
        "motivation": "I built CampusIntel to address a real problem I observed on campus — students frequently depend on unofficial sources for critical academic information, leading to confusion and misinformation. I wanted to design a trustworthy AI system grounded strictly in verified documents that prioritizes correctness over creativity.\n\nRather than building a generic chatbot, my goal was to implement a responsible, document-backed intelligence system that demonstrates how generative AI can be deployed reliably in institutional environments.",
        "learnings": [
            {
                "title": "Retrieval-Augmented Generation (RAG) Architecture",
                "description": "I developed a complete end-to-end RAG pipeline and gained hands-on experience with:",
                "points": [
                    "Document text extraction and intelligent chunking strategies",
                    "Generating semantic embeddings using Vertex AI",
                    "Implementing top-k semantic retrieval for contextual grounding",
                    "Combining retrieved context with LLM prompts for accurate responses",
                    "Designing citation-based answer generation to reduce hallucinations"
                ],
                "footer": "This project transitioned my understanding of RAG from theoretical knowledge to practical, production-style implementation."
            },
            {
                "title": "Responsible & Trustworthy AI System Design",
                "description": "Through this project, I learned the importance of:",
                "points": [
                    "Constraining LLM outputs to verified data sources",
                    "Designing prompts that enforce structure and accuracy",
                    "Balancing AI flexibility with institutional correctness",
                    "Building transparency through citation-backed responses"
                ],
                "footer": "It reshaped how I approach AI development in sensitive, real-world environments."
            },
            {
                "title": "Cloud Architecture & Backend Engineering",
                "description": "I designed and implemented a scalable cloud-based architecture involving:",
                "points": [
                    "Role-based authentication using Firebase Authentication",
                    "Structured Firestore schema for documents, chat logs, deadlines, and analytics",
                    "Cloud Storage integration for official PDF handling",
                    "Cloud Functions for embedding generation, retrieval, and query processing",
                    "End-to-end integration within Google Cloud Platform services"
                ],
                "footer": "This significantly strengthened my backend system design and cloud integration skills."
            },
            {
                "title": "Product Thinking & MVP Execution",
                "description": "Beyond technical skills, I improved my execution discipline by:",
                "points": [
                    "Locking scope to core RAG functionality before adding enhancements",
                    "Prioritizing accuracy and impact over UI polish",
                    "Designing a clear demo flow for judges",
                    "Avoiding over-engineering and unnecessary optimization"
                ],
                "footer": "This experience enhanced my ability to build focused, high-impact MVPs under hackathon constraints."
            }
        ],
        "summary": "AI assistant that answers student questions from official campus PDFs, with citations.",
        "highlights": ["Citation-backed answers (RAG)", "Step-by-step process guidance", "Automatic deadline extraction", "Student and admin dashboards"],
        "why": "Students rely on unofficial sources for deadlines and policies. I wanted answers grounded only in verified documents.",
        "stack": ["Gemini API", "Vertex AI", "Firebase", "GCP", "React"],
        "preview": campusIntel,
        "video": bragVideo,
        "date": "Jan 2026",
        "role": "Sole Developer",
        "link": "",
        "github": "https://github.com/shauncode24/campus-intelligence"
    },
    {
        "title": "FloodAlert",
        "technologies": [
            "React",
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "Firebase",
            "Google Maps API",
            "OpenWeather API",
            "Chart.js",
            "Cloud Hosting"
        ],
        "description": "FloodAlert is a smart flood prediction and disaster management platform that combines rainfall monitoring, real-time alerts, heatmaps, and emergency coordination tools to help communities respond proactively to flood risks.",
        "longDescription": "FloodAlert is a full-stack disaster management and flood warning system designed to provide early risk detection, real-time alerts, and coordinated emergency response tools.\n\nFlood-prone regions often lack centralized digital systems that combine rainfall analytics, predictive indicators, alert broadcasting, and relief coordination. As a result, citizens receive delayed warnings, authorities struggle with damage assessment, and emergency responses become reactive instead of proactive.\n\nFloodAlert addresses this by integrating environmental data monitoring with intelligent analytics and public communication tools. The system collects rainfall and weather data through external APIs and visualizes trends through interactive dashboards and charts. High-risk zones are highlighted using dynamic heatmaps integrated with Google Maps.\n\nWhen risk thresholds are crossed, the platform generates alerts for affected areas. Users can view nearby safe shelters, receive emergency guidance, and submit damage reports with location details. Administrators can monitor analytics, verify reports, and coordinate response efforts.\n\nThe platform supports multi-stakeholder access including citizens, administrators, local authorities, meteorological departments, and NGOs. By combining prediction, visualization, and communication, FloodAlert transforms disaster management from reactive crisis handling into proactive risk mitigation.",
        "features": [
            "Rainfall Monitoring Dashboard – Visualizes live and historical rainfall data using interactive charts.",
            "Flood Risk Heatmaps – Displays high-risk zones dynamically using geospatial mapping.",
            "Real-Time Alert System – Generates alerts when rainfall or risk thresholds are exceeded.",
            "Shelter Locator – Allows users to find the nearest emergency shelters using location-based services.",
            "Damage Report Submission – Citizens can submit geo-tagged flood damage reports.",
            "Admin Analytics Panel – Enables authorities to monitor risk levels, reports, and regional impact.",
            "Multi-Language Support – Improves accessibility across diverse communities."
        ],
        "motivation": "FloodAlert was inspired by the recurring impact of floods in vulnerable regions and the lack of accessible, centralized disaster response platforms. I wanted to build a system that goes beyond prediction by integrating monitoring, alerts, reporting, and coordination into a single platform.\n\nMy goal was to design a solution that empowers both citizens and authorities with timely, actionable information to reduce damage and improve emergency response efficiency.",
        "learnings": [
            {
                "title": "Real-Time Data Integration & Visualization",
                "description": "Through this project, I gained experience in:",
                "points": [
                    "Integrating external weather and rainfall APIs",
                    "Designing dashboards with real-time data updates",
                    "Implementing dynamic charts and trend analysis",
                    "Managing asynchronous data flows in full-stack applications"
                ],
                "footer": "This strengthened my ability to build data-driven applications with live analytics."
            },
            {
                "title": "Geospatial Systems & Mapping",
                "description": "I learned how to:",
                "points": [
                    "Integrate Google Maps API for location-based services",
                    "Render dynamic heatmaps for risk visualization",
                    "Work with geographic coordinates and area-based filtering",
                    "Design location-aware alert mechanisms"
                ],
                "footer": "This introduced me to practical geospatial system design."
            },
            {
                "title": "Full-Stack System Architecture",
                "description": "I designed and implemented:",
                "points": [
                    "A RESTful backend using Node.js and Express",
                    "Database schema for users, alerts, reports, and shelters",
                    "Role-based access control for admins and citizens",
                    "End-to-end frontend-backend integration with React"
                ],
                "footer": "This improved my ability to design scalable and structured full-stack applications."
            },
            {
                "title": "Disaster Management & Product Thinking",
                "description": "Beyond technical skills, I developed:",
                "points": [
                    "Understanding of stakeholder-based system design",
                    "Risk threshold modeling for alert generation",
                    "User-centric design for emergency scenarios",
                    "Awareness of real-world constraints in crisis systems"
                ],
                "footer": "This project enhanced my ability to design socially impactful technology solutions."
            }
        ],
        "summary": "Flood prediction and emergency platform with live rainfall data, risk heatmaps and alerts.",
        "highlights": ["Live rainfall dashboards", "Flood-risk heatmaps", "Threshold-based alerts", "Shelter finder and damage reports"],
        "why": "Late flood warnings hurt vulnerable regions. I wanted monitoring, alerts and response in one place.",
        "stack": ["React", "Node.js", "PostgreSQL", "Google Maps", "Chart.js"],
        "preview": floodAlert,
        "video": bragVideo,
        "date": "Nov 2025",
        "role": "Full-Stack Developer",
        "link": "https://flood-alert-system.vercel.app/",
        "github": "https://github.com/shayaanamir/flood-alert-system"
    },
    {
        "title": "NutriFlow",
        "technologies": [
            "React",
            "Node.js",
            "Express",
            "PostgreSQL",
            "Google Gemini AI",
            "Framer Motion",
            "Recharts",
            "JWT Authentication",
            "Nutritionix API",
            "ExerciseDB API"
        ],
        "description": "NutriFlow is a comprehensive health and fitness web application that combines personalized meal planning, workout tracking, and AI-powered nutritional insights to help users achieve their health goals through data-driven decision making.",
        "longDescription": "NutriFlow is a full-stack health and fitness platform that empowers users to take control of their wellness journey through intelligent meal planning and workout management. The application addresses the common challenge of maintaining consistent health habits by providing structured tools for nutrition tracking and exercise planning.\n\nThe platform leverages the Nutritionix API to provide accurate nutritional data for thousands of foods, allowing users to create detailed meal plans with precise calorie and macronutrient tracking. Each meal plan can be analyzed by Google's Gemini AI, which provides personalized insights on nutritional balance, identifies dietary patterns, and offers actionable suggestions for improvement.\n\nFor fitness tracking, NutriFlow integrates the ExerciseDB API to offer a comprehensive library of exercises. Users can create custom workout routines organized by muscle groups and days of the week, with detailed tracking capabilities for sets, reps, and progress over time. The workout tracker allows users to log their performance in real-time and monitor their fitness journey.\n\nBuilt with a modern tech stack including React for the frontend, Express.js for the backend, and PostgreSQL for data persistence, NutriFlow demonstrates full-stack development capabilities with features like JWT-based authentication, RESTful API design, and responsive UI/UX. The application uses Framer Motion for smooth animations and Recharts for data visualization, creating an engaging and intuitive user experience.\n\nThis project showcases the integration of multiple external APIs, AI-powered features, and complex state management to create a production-ready health and fitness platform.",
        "features": [
            "Meal Planning & Tracking – Create customized meal plans with breakfast, lunch, dinner, and snacks, powered by Nutritionix API for accurate nutritional data.",
            "AI-Powered Diet Analysis – Google Gemini AI provides comprehensive nutritional insights, identifies dietary patterns, and offers personalized suggestions for improvement.",
            "Workout Planning System – Design custom workout routines organized by muscle groups and days, with access to extensive exercise library via ExerciseDB API.",
            "Real-Time Workout Tracking – Log sets, reps, and weights during workouts with progress tracking and performance analytics.",
            "Nutritional Dashboard – Visual macronutrient distribution charts and detailed calorie tracking with protein, carbs, and fats breakdown.",
            "User Authentication – Secure JWT-based authentication system with registration, login, and protected routes.",
            "Responsive Design – Fully responsive interface with smooth animations powered by Framer Motion, optimized for mobile and desktop.",
            "Progress Analytics – Comprehensive tracking tools with visual charts to monitor fitness and nutrition progress over time."
        ],
        "motivation": "NutriFlow was built from the recognition that achieving health and fitness goals requires more than just willpower—it requires structure, data, and intelligent insights. I wanted to create a platform that removes the guesswork from nutrition and fitness planning by providing users with accurate data, AI-powered analysis, and easy-to-use tracking tools.\n\nThe project was driven by a desire to solve real problems in the health tech space: fragmented tracking tools, lack of personalized insights, and difficulty maintaining consistency. By integrating multiple specialized APIs and AI capabilities into a single cohesive platform, NutriFlow aims to make healthy living more accessible and sustainable.",
        "learnings": [
            {
                "title": "Full-Stack Architecture & API Integration",
                "description": "Building NutriFlow taught me how to design and implement a complete full-stack application:",
                "points": [
                    "Architecting RESTful APIs with Express.js for meal plans, workouts, and user management",
                    "Integrating multiple third-party APIs (Nutritionix, ExerciseDB, Google Gemini) with proper error handling",
                    "Designing PostgreSQL database schemas with relational tables for users, meals, exercises, and tracking data",
                    "Implementing secure JWT-based authentication and authorization middleware",
                    "Managing complex state across frontend components with React hooks and context"
                ],
                "footer": "This project solidified my understanding of how to build scalable, maintainable full-stack applications."
            },
            {
                "title": "AI Integration & Prompt Engineering",
                "description": "Implementing AI-powered nutritional analysis required learning how to:",
                "points": [
                    "Integrate Google Gemini AI API for generating structured nutritional insights",
                    "Design effective prompts that return consistent, actionable diet analysis in JSON format",
                    "Parse and validate AI responses for reliable frontend rendering",
                    "Balance AI capabilities with traditional data processing for optimal performance",
                    "Handle AI API rate limits and error states gracefully"
                ],
                "footer": "Working with AI APIs taught me how to leverage LLMs effectively while maintaining application reliability."
            },
            {
                "title": "Data Visualization & User Experience",
                "description": "Creating an intuitive health tracking platform required focus on:",
                "points": [
                    "Implementing interactive charts with Recharts for macronutrient visualization",
                    "Designing smooth page transitions and animations using Framer Motion",
                    "Building responsive layouts that work seamlessly across devices",
                    "Creating intuitive workflows for meal logging and workout tracking",
                    "Optimizing performance for real-time data updates and API calls"
                ],
                "footer": "This project emphasized that great UX is as important as robust backend functionality."
            },
            {
                "title": "Database Design & Complex Queries",
                "description": "Managing interconnected health data taught me advanced database concepts:",
                "points": [
                    "Designing normalized database schemas with proper foreign key relationships",
                    "Writing complex SQL queries to aggregate nutritional data by meal type and date",
                    "Implementing efficient queries for workout tracking with multiple joined tables",
                    "Managing database transactions for multi-step operations (meal plans, workout sessions)",
                    "Optimizing query performance for dashboard analytics and data visualization"
                ],
                "footer": "Building NutriFlow deepened my understanding of relational database design and SQL query optimization."
            }
        ],
        "summary": "Meal planning and workout tracking app with AI-powered nutrition insights.",
        "highlights": ["Meal plans with real nutrition data", "Gemini AI diet analysis", "Custom workouts and set logging", "Macro and progress charts"],
        "why": "Health goals need structure and data, not just willpower. I wanted nutrition and fitness planning in one place.",
        "stack": ["React", "Node.js", "PostgreSQL", "Gemini AI", "Recharts"],
        "preview": nutriflow,
        "video": bragVideo,
        "date": "Jul 2025",
        "role": "Full-Stack Developer",
        "link": "",
        "github": "https://github.com/shauncode24/Nutriflow"
    },
    {
    "title": "Crate",
    "technologies": [
        "React",
        "Vite",
        "FastAPI",
        "Python",
        "Spotify Web API (PKCE OAuth)",
        "Gemini API",
        "rapidfuzz",
        "asyncio",
        "Render",
        "Vercel"
    ],
    "description": "Crate is a full-stack AI-assisted playlist importer that turns raw, unstructured tracklists — pasted text, messy lists, or prose — into fully matched Spotify playlists using LLM-based extraction and confidence-scored search resolution.",
    "longDescription": "Crate was born from a practical frustration: importing large numbers of songs from posts, articles, or lists into Spotify by hand is slow and tedious. Crate automates the entire pipeline — a user pastes raw song text, an LLM (Gemini) extracts structured {title, artist} pairs along with a suggested playlist name and description, and the backend resolves each song against the Spotify Search API using a three-rung query ladder (field-qualified → plain-combined → title-only).\n\nEach candidate is scored using an explainable weighted formula (title similarity, artist similarity, popularity, with a modifier penalty for unrequested live/remix versions) and bucketed into auto-match, needs-review, or not-found. Ambiguous matches are surfaced in a batch review UI where the user can confirm, swap, or skip tracks in one pass before committing to a Spotify playlist.\n\nThe system is built as a monorepo (React + Vite frontend, FastAPI + Python backend) with production concerns baked in: bounded concurrency and 429 backoff for Spotify rate limits, a server-side in-memory match cache, LLM-assisted duplicate detection (parallelized with rapidfuzz + asyncio for large playlists), and a componentized, screen-by-screen UI architecture replacing an original ~1000-line monolithic pipeline file. It's deployed live with the backend on Render and frontend on Vercel.",
    "features": [
        "AI-Powered Extraction – Single LLM call parses messy, unstructured text into structured songs and suggests a playlist name/description.",
        "Three-Rung Spotify Search Ladder – Field-qualified → plain-combined → title-only query fallback for maximum match coverage.",
        "Explainable Scoring Engine – Weighted title/artist/popularity score with a live/remix modifier penalty, fully broken down in the UI.",
        "Batch Review UI – Resolve all ambiguous matches in one screen with radio groups, manual re-search fallback, and atomic confirm.",
        "Rate-Limit-Aware Resolution – Bounded concurrency with exponential backoff + jitter on Spotify 429s, streamed as live progress via NDJSON.",
        "Server-Side Match Cache – In-memory resolution cache to avoid redundant Spotify calls within a session.",
        "Smart Duplicate Detection – Exact + fuzzy (rapidfuzz) + LLM-confirmed near-duplicate checks against a target playlist, parallelized for speed.",
        "Dry-Run Preview & Import Report – Full pre-commit review plus a post-import report breaking down added, skipped, not-found, and failed tracks."
    ],
    "motivation": "Crate started from a real, recurring annoyance: finding a list of songs somewhere — a blog post, a forum thread, a friend's text — and having no fast way to get them into Spotify without manually searching and adding each one. I wanted to build something that was both genuinely useful to me and resume-worthy: a clean, explainable pipeline rather than a black-box 'AI does everything' tool, where every match decision (score breakdown, query rung used, cache hit) is visible and auditable.",
    "learnings": [
        {
            "title": "Explainable Matching & Scoring Design",
            "description": "Building the resolution pipeline taught me how to design a scoring system that's both accurate and interpretable:",
            "points": [
                "Weighted multi-factor scoring (title similarity, artist similarity, popularity) instead of a single opaque confidence number",
                "Handling ambiguity gracefully via auto/review/not-found bucketing thresholds",
                "Applying penalty factors (e.g. live/remix) only when the original request didn't ask for them",
                "Surfacing the full score breakdown in the UI so match decisions are auditable, not just trusted"
            ],
            "footer": "This shaped how I think about presenting AI/algorithmic decisions to users transparently rather than as a black box."
        },
        {
            "title": "Rate-Limiting, Concurrency & Resilience",
            "description": "Integrating real third-party API constraints into the core pipeline (not a side demo) taught me:",
            "points": [
                "Building a generic bounded-concurrency worker pool that preserves original ordering",
                "Implementing exponential backoff with jitter to avoid thundering-herd retries on 429s",
                "Streaming live progress and retry events to the frontend via NDJSON instead of a single blocking response",
                "Treating rate limiting as a first-class pipeline feature, not an isolated developer tool"
            ],
            "footer": "This gave me hands-on experience with the kind of resilience engineering real production integrations require."
        },
        {
            "title": "Performance Optimization Under Real Constraints",
            "description": "Profiling and fixing a genuine slowdown on large playlists (~400 songs) taught me to diagnose before optimizing:",
            "points": [
                "Replacing O(n×m) difflib.SequenceMatcher loops with O(1) dict lookups on normalized titles",
                "Swapping to rapidfuzz for C-optimized fuzzy matching",
                "Parallelizing independent LLM verification calls with asyncio.gather + a bounded semaphore",
                "Cutting runtime from 40–50s to ~15s while accepting irreducible Spotify pagination latency"
            ],
            "footer": "This reinforced measuring actual bottlenecks rather than guessing at optimizations."
        },
        {
            "title": "Incremental Refactoring & Componentization",
            "description": "Migrating a ~1000-line monolithic pipeline file into a clean architecture taught me discipline around refactor sequencing:",
            "points": [
                "Extracting existing logic exactly as-is before redesigning any UI around it",
                "Splitting into a custom hook (state/handlers) plus pure presentational step components",
                "Keeping feature-folder organization with colocated CSS instead of monolithic files",
                "Catching regressions between playground/prototype versions and the polished production UI"
            ],
            "footer": "This experience sharpened my approach to large refactors: separate 'move' from 'change' whenever possible."
        }
    ],
    "summary": "Paste a messy tracklist and Crate turns it into a matched Spotify playlist.",
    "highlights": ["LLM song extraction", "Explainable match scoring", "Batch review for unsure matches", "Rate-limit-aware, cached search"],
    "why": "Moving songs from a post or a chat into Spotify by hand is slow. I wanted a pipeline where every match is explainable.",
    "stack": ["React", "FastAPI", "Spotify API", "Gemini API"],
    "preview": crate,
    "video": bragVideo,
    "date": "Jul 2026",
    "role": "Sole Developer",
    "link": "https://crate-navy.vercel.app/",
    "github": "https://github.com/shauncode24/crate"
    },
    {
    "title": "AltInvest",
    "technologies": [
        "React",
        "Vite",
        "FastAPI",
        "Python",
        "MongoDB",
        "Prophet",
        "scikit-learn",
        "TensorFlow",
        "Framer Motion",
        "Tailwind CSS"
    ],
    "description": "AltInvest (AI Asset Intelligence Platform) is an alternative investment analytics platform that combines price prediction, sentiment analysis, risk scoring, and NFT analytics into a single AI-powered composite metric — the AAI Score — to help users evaluate crypto and alternative assets.",
    "longDescription": "AltInvest is a full-stack analytics platform built to bring institutional-grade intelligence to alternative asset investing — spanning crypto, NFTs, commodities, and tokenized real-world assets. The platform's centerpiece is the AAI (Alternative Asset Index) Score, a composite metric that blends ML-driven price forecasting, real-time sentiment analysis, and risk classification into a single explainable signal.\n\nThe architecture is split into independent, loosely-coupled services: a FastAPI backend that orchestrates requests, a dedicated ML microservice (Prophet + RandomForest + LSTM ensemble) serving 30-day price forecasts and risk scores, a sentiment engine that aggregates and scores news/social data using a VADER + FinBERT ensemble, and a polished React frontend built with an ultra-minimal, atmospheric design philosophy inspired by Apple, Linear, Vercel, and Notion.\n\nThe project is being built incrementally: the frontend and sentiment engine are functional, the ML microservice runs independently with pre-trained Prophet/RandomForest/LSTM models, and the AAI scoring engine currently blends real and mocked inputs while the remaining integration work (live price feeds, NFT backend, full explainability layer, end-to-end testing) is underway.",
    "features": [
        "AAI Score Engine – Composite scoring formula (40% prediction, 30% sentiment, 30% risk) that distills multiple signals into one explainable investment score.",
        "ML Prediction Service – Standalone FastAPI microservice running Prophet, RandomForest, and LSTM models with an agreement/ensemble signal (STRONG_BUY / STRONG_SELL / UNCERTAIN).",
        "Sentiment Engine – RSS + market-signal pipeline using a VADER/FinBERT ensemble with recency decay and trust-weighted source aggregation.",
        "Risk Analytics – Dedicated risk classifier producing volatility, Sharpe ratio, and a contract-normalized 0–100 risk score.",
        "Portfolio & Asset Dashboards – Real-time-styled dashboards for portfolio performance, trending assets, market depth, and asset-level intelligence.",
        "NFT Analytics (in progress) – Frontend scaffolding in place for extending AAI scoring to NFT collections.",
        "Minimal, Atmospheric UI – Restraint-first design system built with React, Framer Motion, and Tailwind, prioritizing whitespace and calm over data density."
    ],
    "motivation": "AltInvest was built to address a gap in alternative asset investing: the lack of a unified, explainable intelligence layer that ties together price prediction, market sentiment, and risk into one coherent signal. Rather than forcing investors to piece together data from disconnected dashboards, AltInvest consolidates prediction, sentiment, and risk models behind a single AAI Score — with the explicit goal of eventually making that score explainable, so users understand *why* an asset is scored the way it is, not just what the number is.",
    "learnings": [
        {
            "title": "Multi-Service ML Architecture",
            "description": "Designing the ML pipeline as an independent microservice taught key lessons in:",
            "points": [
                "Decoupling model training/inference from the main backend via a clean HTTP contract",
                "Handling model cache loading, hot retraining, and graceful fallbacks (e.g. LSTM → Gradient Boosting when TensorFlow is unavailable)",
                "Reconciling internal vs. contract-facing score conventions (e.g. inverted risk scores) without leaking implementation details across service boundaries",
                "Building callable Python functions alongside HTTP endpoints for flexible integration"
            ],
            "footer": "This reinforced the value of strict, well-documented API contracts between independently developed services."
        },
        {
            "title": "Composite Scoring & Explainability",
            "description": "Building the AAI engine surfaced challenges around combining heterogeneous signals:",
            "points": [
                "Normalizing disparate inputs (raw prices, sentiment compounds, risk percentiles) onto a common 0–100 scale",
                "Designing a weighted formula that degrades gracefully when some inputs are still mocked",
                "Recognizing that a trustworthy score requires an explainability layer, not just a number",
                "Iterating the formula in phases as real data sources came online"
            ],
            "footer": "This project underscored that a good composite metric is only as trustworthy as its transparency."
        },
        {
            "title": "Design Restraint Over Data Density",
            "description": "The frontend went through a deliberate design correction, teaching me:",
            "points": [
                "Why an overdesigned, widget-heavy dashboard can undermine trust in financial data",
                "How whitespace, hierarchy, and atmosphere communicate confidence better than density",
                "Applying calm, luxury-grade design language (inspired by Apple, Linear, Vercel, Notion) to a data-heavy domain",
                "Balancing real-time-feeling UI (loading states, live badges) with a minimal aesthetic"
            ],
            "footer": "This shaped a lasting design philosophy: restraint and clarity outperform maximal information density."
        },
        {
            "title": "Incremental Integration at Scale",
            "description": "Working across frontend, backend, ML, and sentiment services in parallel required:",
            "points": [
                "Sequencing integration work so mocked data can be swapped for live data without breaking contracts",
                "Coordinating shared schemas (Pydantic models) across independently developed services",
                "Prioritizing end-to-end connectivity over polishing any single component in isolation",
                "Planning for testing and validation as a distinct, later-phase milestone rather than an afterthought"
            ],
            "footer": "This project reinforced that integration — not any single component — is usually the hardest and most valuable part of a multi-service system."
        }
    ],
    "summary": "Blends price forecasts, sentiment and risk into one explainable AAI Score.",
    "highlights": ["Composite AAI Score", "Prophet, LSTM and RandomForest forecasts", "VADER and FinBERT sentiment", "Volatility and Sharpe risk scoring"],
    "why": "Alternative asset data lives in disconnected dashboards. I wanted one explainable score for prediction, sentiment and risk.",
    "stack": ["React", "FastAPI", "MongoDB", "Prophet", "TensorFlow"],
    "preview": altInvest,
    "video": bragVideo,
    "date": "Ongoing",
    "role": "Frontend & Sentiment Engineer",
    "link": null,
    "github": "https://github.com/shayaanamir/AltInvest"
    },
    {
        "title": "ZenCare",
        "technologies": [
            "HTML",
            "CSS",
            "JavaScript"
        ],
        "description": "ZenCare is a mental wellness web platform designed during the Devstorm Hackathon (BITS Goa) that combines meditation, therapy resources, and productivity tools to help users manage stress and improve focus.",
        "longDescription": "ZenCare is a mental health and wellness platform created during the Devstorm Hackathon hosted by BITS Goa, where our team built and deployed the product within a 36-hour sprint, ultimately placing among the top 25 teams.\n\nThe idea behind ZenCare was to create a digital sanctuary in an increasingly distracted and stressful world. Modern lifestyles often leave little room for mental clarity, emotional balance, or mindful breaks. ZenCare was designed to offer users a structured yet simple way to manage stress, regain focus, and build emotional resilience through accessible digital tools.\n\nThe platform integrates guided audio sessions, reading-based therapy content, yoga routines, and a Pomodoro productivity timer into a clean, calming interface. It also provides access to professional consultation resources for users who may require expert support beyond self-guided tools.\n\nThis project holds special significance for me as it was my first hackathon and my first complete web development project. It marked my entry into building real-world applications from scratch — handling UI design, frontend logic, user experience flow, and deployment under intense time constraints. ZenCare was not only a product milestone but also the foundation of my journey into web development and product building.",
        "features": [
            "Audio Therapy & Guided Sessions – Stress-reduction and relaxation audio modules designed to promote calmness.",
            "Reading Therapy & Daily Inspiration – Curated written content aimed at improving emotional resilience and motivation.",
            "Yoga Therapy Module – Simple, guided routines supporting the mind-body connection.",
            "Pomodoro Productivity Timer – Built-in focus tool to reduce distractions and improve time management.",
            "Professional Help Resources – Quick access to external consultation and expert mental health services.",
            "Minimal & Soothing UI – Designed with simplicity and calm user experience as core principles."
        ],
        "motivation": "ZenCare was built from the belief that mental well-being should be accessible and stigma-free. I wanted to create a platform that encourages people to pause, breathe, and prioritize their emotional health in a fast-moving digital world.\n\nAs my first web development project, it was also driven by curiosity — I wanted to challenge myself to transform an idea into a fully functioning product within a competitive hackathon environment.",
        "learnings": [
            {
                "title": "Empathy-Driven Product Design",
                "description": "While building ZenCare, I learned the importance of designing for emotional needs by:",
                "points": [
                    "Understanding stress and burnout as real user pain points",
                    "Designing calming user flows and minimal interfaces",
                    "Prioritizing clarity and simplicity over feature overload",
                    "Creating a safe and welcoming digital experience"
                ],
                "footer": "This project taught me that user empathy is as important as technical execution."
            },
            {
                "title": "Foundations of Web Development",
                "description": "As my first full web project, I gained hands-on experience in:",
                "points": [
                    "Structuring web pages using semantic HTML",
                    "Styling responsive layouts with CSS",
                    "Implementing interactive functionality with JavaScript",
                    "Connecting user interactions with dynamic UI updates"
                ],
                "footer": "ZenCare laid the groundwork for my future full-stack development journey."
            },
            {
                "title": "Hackathon Execution & Team Collaboration",
                "description": "During the 36-hour build sprint, I developed skills in:",
                "points": [
                    "Rapid ideation and scope prioritization",
                    "Dividing responsibilities effectively within a team",
                    "Building and refining features under strict deadlines",
                    "Presenting and pitching a working prototype confidently"
                ],
                "footer": "This experience strengthened my ability to build efficiently under pressure."
            },
            {
                "title": "Holistic Problem Solving",
                "description": "ZenCare required blending multiple disciplines, including:",
                "points": [
                    "Basic psychological research for wellness content structure",
                    "UX design principles for calming interfaces",
                    "Product thinking to balance utility and simplicity",
                    "Technical implementation within tight constraints"
                ],
                "footer": "I learned that impactful solutions often come from combining empathy, design, and technology."
            }
        ],
        "summary": "Mental wellness site built in a 36-hour sprint at the Devstorm hackathon (BITS Goa), top 25 teams.",
        "highlights": ["Guided audio sessions", "Reading and yoga therapy", "Pomodoro focus timer", "Professional help resources"],
        "why": "Mental wellbeing should be accessible. It was also my first hackathon and my first full web project.",
        "stack": ["HTML", "CSS", "JavaScript"],
        "preview": zencare,
        "video": bragVideo,
        "date": "Jan 2024",
        "role": "Frontend Developer",
        "link": "https://www.shreyanstatiya.tech/projects/zencare",
        "github": "https://github.com/Percobain/ZenCare"
    },
    {
        "title": "Portfolio",
        "technologies": [
            "HTML",
            "CSS",
            "JavaScript",
            "Three.js",
            "GSAP",
            "LibreSprite",
            "Mine-imator",
            "Responsive Design",
            "Custom Animation Systems"
        ],
        "description": "An immersive Minecraft-themed portfolio featuring animated world elements, dynamic environment transitions, custom pixel assets, and game-inspired interactions.",
        "longDescription": "The Minecraft Interactive Portfolio is an immersive, game-inspired personal website that transforms a traditional portfolio into an interactive digital world. Instead of static sections and conventional layouts, the project recreates a Minecraft-style environment complete with animated elements, environmental mood transitions, and interactive components.\n\nThe world includes dynamic lighting modes such as sunrise, sunset, and night themes, along with animated elements like a crackling campfire with smoke effects and a responsive dog companion. Each portfolio section is designed as an interactive block that scales, animates, and plays custom sounds on hover and click — mimicking in-game mechanics.\n\nPixel assets were refined and edited using LibreSprite to maintain visual consistency and precise scaling. Character and environmental animations were created using Mine-imator and integrated seamlessly into the web experience. These animations were optimized for smooth playback while preserving a pixel-accurate aesthetic.\n\nThe project emphasizes experiential design, combining frontend engineering, animation timing, sound design, and environment logic. Careful attention was given to maintaining perspective accuracy, atmospheric transitions, and consistent world-building elements. This portfolio reflects both creative direction and technical depth — turning personal branding into an interactive, playable experience.",
        "features": [
            "Dynamic Environment System – Time-based atmosphere transitions (sunrise, sunset, night, weather variations).",
            "Animated World Elements – Campfire with sound and smoke effects, interactive dog animations created via Mine-imator.",
            "Custom Pixel Asset Editing – Visual refinement and scaling consistency using LibreSprite.",
            "Interactive Work Blocks – Clickable and hover-responsive blocks with scaling and sound feedback.",
            "Immersive Sound Design – Ambient and interaction-based audio to enhance realism.",
            "Optimized Animation Integration – Smooth rendering and controlled animation timing across scenes.",
            "Responsive World Layout – Maintains structure and visual integrity across screen sizes."
        ],
        "motivation": "I wanted to build a portfolio that reflects my creativity and technical precision rather than relying on conventional templates. Minecraft symbolizes building from scratch — which aligns with how I approach software development.\n\nThis project was driven by the idea of transforming a static portfolio into a memorable experience. By combining pixel art, animation tools, and frontend engineering, I aimed to create something that feels alive, interactive, and uniquely personal.",
        "learnings": [
            {
                "title": "Advanced Animation & Integration",
                "description": "Through this project, I strengthened my ability to:",
                "points": [
                    "Create custom animations using Mine-imator and integrate them into web interfaces",
                    "Synchronize multiple animations and environmental transitions",
                    "Optimize animation performance for smooth rendering",
                    "Manage interactive states without breaking immersion"
                ],
                "footer": "This significantly improved my confidence in building animation-heavy web interfaces."
            },
            {
                "title": "Pixel Art & Asset Workflow",
                "description": "Working with LibreSprite allowed me to:",
                "points": [
                    "Edit and refine pixel assets for visual consistency",
                    "Maintain accurate scaling and proportions",
                    "Design cohesive environment elements",
                    "Understand asset pipeline integration from creation to deployment"
                ],
                "footer": "It introduced me to a structured asset design workflow beyond pure coding."
            },
            {
                "title": "Experience-Centric Frontend Engineering",
                "description": "I developed deeper understanding of:",
                "points": [
                    "Designing immersive storytelling through UI interactions",
                    "Balancing aesthetics with usability",
                    "Creating emotional engagement using sound and motion",
                    "Structuring frontend logic for dynamic environment states"
                ],
                "footer": "This shifted my perspective from building websites to crafting interactive experiences."
            },
            {
                "title": "Creative Engineering & Personal Branding",
                "description": "The project taught me how to:",
                "points": [
                    "Translate game mechanics into functional web interactions",
                    "Differentiate myself through creative technical projects",
                    "Combine design tools with frontend engineering",
                    "Build a portfolio that stands out in competitive developer spaces"
                ],
                "footer": "It represents the fusion of creativity, engineering, and storytelling in my development journey."
            }
        ],
        "summary": "An immersive Minecraft-world portfolio with day and night modes, sound and custom pixel art.",
        "highlights": ["Sunrise, sunset and night modes", "Animated campfire and dog", "Custom pixel assets in LibreSprite", "Interactive blocks with sound"],
        "why": "Minecraft means building from scratch, which is how I approach software. I wanted a portfolio people remember.",
        "stack": ["HTML", "CSS", "JavaScript", "Three.js", "GSAP"],
        "preview": portfolio,
        "video": bragVideo,
        "date": "Feb 2026",
        "role": "Frontend Dev & Designer",
        "link": "https://shaunak-portfolio-seven.vercel.app/",
        "github": "https://github.com/shauncode24/portfolio-v4"
    }
];
