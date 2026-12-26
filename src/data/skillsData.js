// Skills Icons
import cIcon from '@/assets/skills/skills_section/c.png';
import javaIcon from '@/assets/skills/skills_section/java.png';
import pythonIcon from '@/assets/skills/skills_section/python.png';
import jsIcon from '@/assets/skills/skills_section/js.png';
import tsIcon from '@/assets/skills/skills_section/ts.png';
import htmlIcon from '@/assets/skills/skills_section/html.png';
import cssIcon from '@/assets/skills/skills_section/css.png';
import reactIcon from '@/assets/skills/skills_section/react.png';
import angularIcon from '@/assets/skills/skills_section/angular.webp';
import bootstrapIcon from '@/assets/skills/skills_section/bootstrap.png';
import nodeIcon from '@/assets/skills/skills_section/node.webp';
import expressIcon from '@/assets/skills/skills_section/express.webp';
import aspIcon from '@/assets/skills/skills_section/asp.png';
import flaskIcon from '@/assets/skills/skills_section/flask.webp';
import mongoIcon from '@/assets/skills/skills_section/mongodb.png';
import postgresIcon from '@/assets/skills/skills_section/postgresql.webp';
import mysqlIcon from '@/assets/skills/skills_section/mysql.png';
import firebaseIcon from '@/assets/skills/skills_section/firebase.png';
import supabaseIcon from '@/assets/skills/skills_section/supabase.webp';
import githubIcon from '@/assets/skills/skills_section/github.png';
import dockerIcon from '@/assets/skills/skills_section/docker.png';
import viteIcon from '@/assets/skills/skills_section/vite.png';
import vscodeIcon from '@/assets/skills/skills_section/vscode.png';
import figmaIcon from '@/assets/skills/skills_section/figma.png';
import postmanIcon from '@/assets/skills/skills_section/postman.svg';
import csharpSvg from '@/assets/skills/skills_section/csharp.svg';
import dartSvg from '@/assets/skills/skills_section/dart.svg';
import efcoreSvg from '@/assets/skills/skills_section/efcore.svg';
import fastapiSvg from '@/assets/skills/skills_section/fastapi.svg';
import finbertSvg from '@/assets/skills/skills_section/finbert.png';
import flutterSvg from '@/assets/skills/skills_section/flutter.svg';
import gitSvg from '@/assets/skills/skills_section/git.svg';
import googlegeminiSvg from '@/assets/skills/skills_section/googlegemini.svg';
import groqSvg from '@/assets/skills/skills_section/groq.svg';
import huggingfaceSvg from '@/assets/skills/skills_section/huggingface.svg';
import jsonwebtokensSvg from '@/assets/skills/skills_section/jsonwebtokens.svg';
import jupyterSvg from '@/assets/skills/skills_section/jupyter.svg';
import leafletSvg from '@/assets/skills/skills_section/leaflet.svg';
import lightgbmSvg from '@/assets/skills/skills_section/lightgbm.svg';
import matplotlibSvg from '@/assets/skills/skills_section/matplotlib.svg';
import microsoftsqlserverSvg from '@/assets/skills/skills_section/microsoftsqlserver.svg';
import numpySvg from '@/assets/skills/skills_section/numpy.svg';
import pandasSvg from '@/assets/skills/skills_section/pandas.svg';
import ragSvg from '@/assets/skills/skills_section/rag.svg';
import reactSvg from '@/assets/skills/skills_section/react.svg';
import scikitlearnSvg from '@/assets/skills/skills_section/scikitlearn.svg';
import sqlSvg from '@/assets/skills/skills_section/sql.svg';
import sqlalchemySvg from '@/assets/skills/skills_section/sqlalchemy.svg';
import swiftSvg from '@/assets/skills/skills_section/swift.svg';
import tailwindcssSvg from '@/assets/skills/skills_section/tailwindcss.svg';
import tensorflowSvg from '@/assets/skills/skills_section/tensorflow.svg';
import vaderSvg from '@/assets/skills/skills_section/vader.svg';
import vercelSvg from '@/assets/skills/skills_section/vercel.svg';

// Tab Icons
import langTabIcon from '@/assets/skills/tab_icons/languages.png';
import frontendTabIcon from '@/assets/skills/tab_icons/frontend.png';
import backendTabIcon from '@/assets/skills/tab_icons/backend.png';
import databaseTabIcon from '@/assets/skills/tab_icons/database.png';
import aimlTabIcon from '@/assets/skills/tab_icons/aiml.png';
import toolsTabIcon from '@/assets/skills/tab_icons/tools.png';

// Recipe Icons
import mernStackIcon from '@/assets/skills/recipes/mernstack.png';
import pernStackIcon from '@/assets/skills/recipes/pernstack.jpeg';
import meanStackIcon from '@/assets/skills/recipes/meanstack.png';
import staticWebIcon from '@/assets/skills/recipes/staticwebsite.png';
import serverlessIcon from '@/assets/skills/recipes/modernserverless.png';
import flaskStackIcon from '@/assets/skills/recipes/flaskfullstack.png';
import pythonApiIcon from '@/assets/skills/recipes/pythonrestapi.png';
import enterpriseStackIcon from '@/assets/skills/recipes/enterprisestack.png';
import mlWebAppIcon from '@/assets/skills/recipes/mlwebapp.png';
import nlpAppIcon from '@/assets/skills/recipes/nlpapplication.png';
import tfJsAppIcon from '@/assets/skills/recipes/tensorflowjsapp.png';
import dsPipelineIcon from '@/assets/skills/recipes/datasciencepipeline.png';
import mlPipelineIcon from '@/assets/skills/recipes/mlpipeline.png';
import dlPipelineIcon from '@/assets/skills/recipes/deeplearningpipeline.png';
import tsMeanIcon from '@/assets/skills/recipes/typescriptmean.png';
import microservicesIcon from '@/assets/skills/recipes/microservicesstack.png';

export const skillsData = {
    languages: [
        { name: "C", icon: cIcon },
        { name: "Java", icon: javaIcon },
        { name: "Python", icon: pythonIcon },
        { name: "JavaScript", icon: jsIcon },
        { name: "TypeScript", icon: tsIcon },
        { name: "C#", icon: csharpSvg },
        { name: "SQL", icon: sqlSvg },
        { name: "Swift", icon: swiftSvg },
        { name: "Dart", icon: dartSvg },
    ],
    frontend: [
        { name: "HTML 5", icon: htmlIcon },
        { name: "CSS", icon: cssIcon },
        { name: "React", icon: reactIcon },
        { name: "Angular", icon: angularIcon },
        { name: "Bootstrap", icon: bootstrapIcon },
        { name: "Tailwind CSS", icon: tailwindcssSvg },
        { name: "Leaflet", icon: leafletSvg },
        { name: "React Native", icon: reactSvg },
        { name: "Flutter", icon: flutterSvg },
    ],
    backend: [
        { name: "Node.js", icon: nodeIcon },
        { name: "Express.js", icon: expressIcon },
        { name: "ASP.NET Core", icon: aspIcon },
        { name: "Flask", icon: flaskIcon },
        { name: "FastAPI", icon: fastapiSvg },
        { name: "SQLAlchemy", icon: sqlalchemySvg },
        { name: "Entity Framework", icon: efcoreSvg },
        { name: "JWT", icon: jsonwebtokensSvg },
    ],
    database: [
        { name: "MongoDB", icon: mongoIcon },
        { name: "PostgreSQL", icon: postgresIcon },
        { name: "MySQL", icon: mysqlIcon },
        { name: "Firebase", icon: firebaseIcon },
        { name: "Supabase", icon: supabaseIcon },
        { name: "SQL Server", icon: microsoftsqlserverSvg },
    ],
    aiml: [
        { name: "Gemini API", icon: googlegeminiSvg },
        { name: "Groq", icon: groqSvg },
        { name: "RAG", icon: ragSvg },
        { name: "FinBERT", icon: finbertSvg },
        { name: "VADER", icon: vaderSvg },
        { name: "LightGBM", icon: lightgbmSvg },
        { name: "TensorFlow", icon: tensorflowSvg },
        { name: "Scikit-learn", icon: scikitlearnSvg },
        { name: "Pandas", icon: pandasSvg },
        { name: "NumPy", icon: numpySvg },
        { name: "Hugging Face", icon: huggingfaceSvg },
        { name: "Jupyter", icon: jupyterSvg },
        { name: "MatPlotLib", icon: matplotlibSvg },
    ],
    tools: [
        { name: "GitHub", icon: githubIcon },
        { name: "Docker", icon: dockerIcon },
        { name: "Vite", icon: viteIcon },
        { name: "VS Code", icon: vscodeIcon },
        { name: "Figma", icon: figmaIcon },
        { name: "Postman", icon: postmanIcon },
        { name: "Git", icon: gitSvg },
        { name: "Vercel", icon: vercelSvg },
    ],
};

export const tabNames = ["languages", "frontend", "backend", "database", "aiml", "tools"];

export const tabIcons = {
    languages: langTabIcon,
    frontend: frontendTabIcon,
    backend: backendTabIcon,
    database: databaseTabIcon,
    aiml: aimlTabIcon,
    tools: toolsTabIcon,
};

export const recipes = [
    {
        "ingredients": ["MongoDB", "Express.js", "React", "Node.js"],
        "result": "MERN Stack",
        "icon": mernStackIcon
    },
    {
        "ingredients": ["PostgreSQL", "Express.js", "React", "Node.js"],
        "result": "PERN Stack",
        "icon": pernStackIcon
    },
    {
        "ingredients": ["MongoDB", "Express.js", "Angular", "Node.js"],
        "result": "MEAN Stack",
        "icon": meanStackIcon
    },
    {
        "ingredients": ["HTML 5", "CSS", "JavaScript"],
        "result": "Static Website",
        "icon": staticWebIcon
    },

    // Modern Serverless Stacks
    {
        "ingredients": ["React", "Supabase", "TypeScript"],
        "result": "Modern Serverless",
        "icon": serverlessIcon
    },

    // Python Web Frameworks
    {
        "ingredients": ["Python", "Flask", "PostgreSQL", "React"],
        "result": "Flask Full-Stack",
        "icon": flaskStackIcon
    },
    {
        "ingredients": ["Python", "Flask", "MongoDB"],
        "result": "Python REST API",
        "icon": pythonApiIcon
    },

    // Enterprise & .NET Stacks
    {
        "ingredients": ["ASP.NET Core", "PostgreSQL", "Angular", "TypeScript"],
        "result": "Enterprise Stack",
        "icon": enterpriseStackIcon
    },

    // AI/ML Web Applications
    {
        "ingredients": ["Python", "TensorFlow", "Flask", "React"],
        "result": "ML Web App",
        "icon": mlWebAppIcon
    },
    {
        "ingredients": ["Python", "Hugging Face", "Flask", "React"],
        "result": "NLP Application",
        "icon": nlpAppIcon
    },
    {
        "ingredients": ["Node.js", "TensorFlow", "Express.js", "React"],
        "result": "TensorFlow.js App",
        "icon": tfJsAppIcon
    },

    // Data Science & Analytics
    {
        "ingredients": ["Python", "Pandas", "NumPy", "MatPlotLib", "Jupyter"],
        "result": "Data Science Pipeline",
        "icon": dsPipelineIcon
    },
    {
        "ingredients": ["Python", "Scikit-learn", "Pandas", "NumPy"],
        "result": "ML Pipeline",
        "icon": mlPipelineIcon
    },
    {
        "ingredients": ["Python", "TensorFlow", "Pandas", "NumPy", "Jupyter"],
        "result": "Deep Learning Pipeline",
        "icon": dlPipelineIcon
    },

    // Modern TypeScript Stacks
    {
        "ingredients": ["TypeScript", "Angular", "Node.js", "MongoDB"],
        "result": "TypeScript MEAN",
        "icon": tsMeanIcon
    },

    // Microservices & Containerized
    {
        "ingredients": ["Node.js", "Express.js", "MongoDB", "Docker"],
        "result": "Microservices Stack",
        "icon": microservicesIcon
    }
];