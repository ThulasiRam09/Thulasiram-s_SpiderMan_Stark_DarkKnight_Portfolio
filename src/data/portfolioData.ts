import { ProfileData, Project, SkillCategory, EducationItem, CertificationItem, ExperienceItem, GalleryItem } from '../types';

export const profileData: ProfileData = {
  name: "Nainaru Thulasiram",
  heroHeadline: "I AM THULASIRAM.",
  title: "Java Backend Developer | Spring Boot | REST APIs | MySQL",
  tagline: "Building powerful software solutions, one line at a time.",
  objective: "A Computer Science Engineering student passionate about Java development, backend engineering, problem-solving, and building real-world enterprise software applications.",
  aboutText: "Computer Science and Engineering undergraduate at Sri Venkateswara College of Engineering (SVCE, Tirupati) with an outstanding academic record (9.2/10 CGPA). My technical bedrock is anchored in Core Java, Spring Boot microservices, Spring Data JPA, Hibernate, multi-threading, concurrency, and relational database management with MySQL. Complementing my backend expertise, I solve complex algorithmic problems on LeetCode (300+ problems solved) and engineer practical full-stack AI applications such as TalentCheck and the Human Development Index Predictor. Inspired by the relentless discipline of The Dark Knight, I approach software engineering with precision, clean modular architecture, and zero compromise on reliability.",
  location: "Tirupati, Andhra Pradesh, India",
  email: "nainaruthulasiram@gmail.com",
  phone: "+91 6301556955",
  github: "https://github.com/ThulasiRam09",
  leetcode: "https://leetcode.com/u/ThulasiRam1285/",
  linkedin: "https://www.linkedin.com/in/nainaru-thulasiram-4a7926293",
  resumeDriveUrl: "/resume.pdf",
  certificatesDriveUrl: "https://drive.google.com/drive/folders/1LTNeaS6zc8IZmTO6Q0lWTnvtMpFo0lzS",
  cgpa: "9.2/10",
  leetcodeSolvedCount: "300+",
  targetRoles: [
    "Java Backend Developer",
    "Spring Boot Developer",
    "Software Engineer",
    "Java Full-Stack Developer",
    "Graduate Engineer Trainee",
    "Backend Engineering Intern"
  ]
};

export const projectsData: Project[] = [
  {
    id: "smart-procurement",
    caseFileNumber: "CASE FILE #001",
    title: "Smart Procurement & Vendor Management System",
    subtitle: "Enterprise Spring Boot & MySQL Supply Chain Governance Platform",
    category: "Enterprise Java",
    featured: true,
    isHighlight: true,
    badgeText: "Infosys Springboard Internship",
    iconName: "ShieldCheck",
    screenshotUrl: "/images/gallery/thulasiram_hero.jpg",
    description: "An enterprise procurement governance system architected to automate vendor evaluation, purchase requisitions, RFQ bidding, and quotation lifecycle workflows.",
    fullDescription: "Built during the Infosys Springboard Internship, this system solves supply chain bottlenecks by transitioning manual procurement to an automated, auditable digital platform. It features complete vendor lifecycle onboarding, dynamic RFQ generation, competitive bid comparison, automated purchase order authorization, and real-time vendor performance scorecards based on delivery SLA and quality metrics.",
    problemStatement: "Organizations suffer delays, non-compliant vendor procurement, and opaque purchase auditing when handling manual tender submissions and spreadsheets.",
    proposedSolution: "A secure, centralized Spring Boot web application with role-based access control (Admin, Procurement Officer, Vendor), automated RFQ dispatch, and ACID-compliant transaction records in MySQL.",
    technologies: ["Spring Boot", "Spring Data JPA", "Hibernate", "Java", "MySQL", "REST APIs", "Thymeleaf", "HTML/CSS"],
    features: [
      "Vendor onboarding, compliance verification, and performance rating engine",
      "Automated Request for Quotation (RFQ) distribution and vendor bidding portal",
      "Purchase Requisition approval hierarchy with role-based security (RBAC)",
      "Audit trail tracking and invoice reconciliation pipelines"
    ],
    architectureDetails: "Layered Spring Boot architecture (Controller -> Service -> DAO/Repository) with Spring Security, Hibernate ORM entity relationships, and parameterized MySQL transactions.",
    myContribution: "Engineered the core vendor evaluation algorithm, implemented Spring Data JPA repository layer with custom JPQL queries, and developed the RESTful quotation submission endpoints.",
    githubUrl: "https://github.com/ThulasiRam09/Smart-Procurement-and-Vendor-Management-System-.git",
    liveUrl: ""
  },
  {
    id: "thulasi-bank",
    caseFileNumber: "CASE FILE #002",
    title: "Thulasi Savings & Trust Bank Application",
    subtitle: "ACID-Compliant Core Java & JDBC Financial Transaction Platform",
    category: "Java Backend",
    featured: true,
    isHighlight: true,
    badgeText: "Core Java & Database",
    iconName: "Landmark",
    screenshotUrl: "/images/gallery/life_curb_chill.jpg",
    description: "A secure core banking management engine providing atomic financial transactions, SQL-injection-proof database persistence, and multi-tier account security.",
    fullDescription: "The Thulasi Savings & Trust Bank application demonstrates enterprise-grade Core Java capabilities and strict database transaction boundaries. It orchestrates account creations, deposits, withdrawals, fund transfers, and balance audits. Built with JDBC PreparedStatements and atomic commit/rollback mechanisms, it guarantees that no financial record is corrupted under transient exceptions.",
    problemStatement: "Financial systems require zero tolerance for race conditions, dirty reads, unhandled exceptions, and SQL injection vulnerabilities during customer money transfers.",
    proposedSolution: "Architected with pure Java OOP and JDBC, enforcing explicit connection transactions (setAutoCommit=false), custom banking exception hierarchies, and parameterized queries.",
    technologies: ["Core Java", "JDBC", "MySQL", "OOP Design", "Exception Handling", "Transaction Management"],
    features: [
      "Atomic inter-account fund transfers with rollback safeguards on failure",
      "Parameterized JDBC PreparedStatements eliminating SQL injection vulnerabilities",
      "Custom domain exception handling (InsufficientFundsException, AccountNotFoundException)",
      "Detailed timestamped transaction audit ledger and real-time statement generation"
    ],
    architectureDetails: "Data Access Object (DAO) pattern isolating database interactions from business logic, utilizing MySQL connection pools and structured relational schemas.",
    myContribution: "Designed the relational database schema, programmed atomic transfer procedures, and implemented comprehensive input validation defense layers.",
    githubUrl: "https://github.com/ThulasiRam09/Thulasi-Savings-Trust-Bank-Application.git",
    liveUrl: ""
  },
  {
    id: "hand-cricket",
    caseFileNumber: "CASE FILE #003",
    title: "HandCricket Arena Full Stack Web App Game",
    subtitle: "Interactive Real-Time Hand Cricket Gaming & Sports Engine",
    category: "Full-Stack Web",
    featured: true,
    isHighlight: true,
    badgeText: "Full-Stack Game",
    iconName: "Trophy",
    screenshotUrl: "/images/projects/handcricket-arena.jpg",
    description: "An engaging online multiplayer and algorithmic bot hand-cricket web game that digitizes the classic schoolyard hand game into an interactive responsive experience.",
    fullDescription: "HandCricket Arena brings the beloved hand-cricket format to the web with an interactive gaming UI, intelligent bot decision heuristics, live match scoreboard tracking, target calculation, and sound effects. The game evaluates user number inputs against computer plays in real time, determining runs, wickets, innings switches, and match summaries.",
    problemStatement: "Traditional hand-cricket lacks a digitized, fair, and accessible web format for quick matches with friends or responsive bot opponents.",
    proposedSolution: "A fast, responsive web application with animated scoreboards, dynamic commentary feeds, randomized bot probabilities, and stateful match managers.",
    technologies: ["JavaScript", "React.js / Web", "HTML5", "CSS3", "Game Logic Engine", "State Management"],
    features: [
      "Real-time turn-based match engine with batting, bowling, and target chasing",
      "Dynamic cricket scoreboard tracking overs, run rate, wickets, and ball history",
      "Interactive commentary feed providing live game feedback and match highlights",
      "Responsive, mobile-friendly gaming interface with haptic/visual animations"
    ],
    architectureDetails: "Component-driven frontend managing stateful game phases (Toss -> Innings 1 -> Target Chase -> Result) with modular game math modules.",
    myContribution: "Programmed the complete game state machine, developed the bot move selection algorithm, and styled the match interface for mobile and desktop screens.",
    githubUrl: "https://github.com/ThulasiRam09/HandCricket-Arena-.git",
    liveUrl: "https://handcricket-arena.vercel.app/"
  },
  {
    id: "chess-arena",
    caseFileNumber: "CASE FILE #008",
    title: "Chess Arena – Online Multiplayer Chess Platform",
    subtitle: "Glassmorphism Full-Stack Chess Platform with Stockfish 16 AI & Socket.IO",
    category: "Full-Stack Real-Time",
    featured: true,
    isHighlight: true,
    badgeText: "Featured • Live on Render",
    iconName: "Crown",
    screenshotUrl: "/images/projects/chess-arena.png",
    description: "An interactive online chess platform featuring AI-powered gameplay, real-time multiplayer matches, customizable chessboards, and personalized gaming experiences. Players can challenge computer opponents or invite friends to private chess rooms.",
    fullDescription: "A modern glassmorphism chess gaming platform engineered to provide an engaging chess experience through adaptive Stockfish 16 NNUE AI opponents and server-validated real-time multiplayer gameplay. Supports private game rooms with shareable invite links, custom board and piece color themes, daily puzzles, match replays, exit protection, and persistent match history via JWT authentication or instant Guest Mode.",
    problemStatement: "Browser-based chess tools often suffer from sluggish UI feedback, unvalidated client-side multiplayer state, or lack seamless room invites and visual customization.",
    proposedSolution: "Built a glassmorphism React + TypeScript client synced in real time over Socket.IO WebSockets to an Express.js + Node.js server with server-side chess.js move validation, Stockfish 16 NNUE WASM AI, and PostgreSQL persistence.",
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Node.js", "Express.js", "Socket.IO", "chess.js", "Stockfish", "PostgreSQL"],
    features: [
      "Play Against Stockfish 16 NNUE AI (5 adaptive skill levels)",
      "Real-time multiplayer chess with server-validated Socket.IO rooms & private invites",
      "Customizable glassmorphism chessboard themes & multiple piece color sets",
      "JWT user authentication, instant Guest Mode, match history, replays & daily puzzles"
    ],
    architectureDetails: "Frontend: React 18, TypeScript, Tailwind CSS, and Framer Motion with ExitGuard & theme customization contexts. Backend: Node.js + Express.js REST APIs and Socket.IO room handlers validating legal moves via chess.js. Engine & Storage: Stockfish 16 WASM AI + PostgreSQL (pg) with JWT & bcrypt authentication.",
    myContribution: "Designed and implemented the complete full-stack architecture including Socket.IO multiplayer room sync, Stockfish 16 integration, JWT/Guest auth, customizable UI themes, and Render production deployment.",
    githubUrl: "https://github.com/ThulasiRam09/Thulasiram-Chess_Game",
    liveUrl: "https://thulasiram-chess-game.onrender.com/"
  },
  {
    id: "code-arena",
    caseFileNumber: "CASE FILE #009",
    title: "CodeArena — Competitive Programming & Real-Time 1v1 Coding Arena",
    subtitle: "Compete. Code. Conquer. • Monaco IDE, WebSocket 1v1 Duels & Judge0 CE",
    category: "Full-Stack & Distributed Systems",
    featured: true,
    isHighlight: true,
    badgeText: "Featured • Live Demo In Progress",
    iconName: "Code2",
    screenshotUrl: "/images/projects/codearena.png",
    description: "A full-stack competitive programming platform featuring an in-browser Monaco IDE, real-time WebSocket 1v1 coding duels, rated contests, and sandboxed multi-language code execution. Built with React 19, TypeScript, Three.js/WebGL2, Java 21, Spring Boot 3.4, and Dockerized Judge0 CE.",
    fullDescription: "CodeArena is a production-style competitive programming platform inspired by LeetCode and Codeforces. It combines a distraction-free multi-language IDE with real-time multiplayer battles, rated contests, analytics, and an admin problem-management suite — all styled in a custom Obsidian Gold / Warm Ivory design system.",
    problemStatement: "Traditional coding practice sites separate solo problem solving from real-time competitive duels and rarely provide self-hostable sandboxed execution with strict visible/hidden test isolation.",
    proposedSolution: "A full-stack Java 21 + Spring Boot 3.4 and React 19 + TypeScript platform combining a resizable Monaco IDE, STOMP WebSocket multiplayer rooms, rated contests, and Dockerized Judge0 CE sandboxed code execution.",
    technologies: ["Java 21", "Spring Boot 3.4", "React 19", "TypeScript", "WebSockets (STOMP)", "JWT Security", "Monaco Editor", "Three.js", "MySQL 8", "Redis 7", "Docker", "Judge0 CE"],
    features: [
      "Resizable split-pane Monaco Editor supporting Java, Python, C, C++, and JavaScript with auto-saved drafts, custom input runs, and hidden-test submissions",
      "Real-time 1v1 coding duels & private multiplayer rooms with invite codes, multi-problem sets, and countdown timers via Spring WebSocket / STOMP",
      "Rated public/private contests with live standings, GitHub-style activity heatmap, daily streaks, topic analytics, 10 achievement badges, notes & discussions",
      "50 seeded problems with strict visible/hidden test-case isolation plus an Admin bulk JSON importer capable of ingesting up to 150 problems",
      "Sandboxed Dockerized Judge0 CE execution (CPU/memory limits, disabled networking) paired with a zero-Docker local dev sandbox and HTTP 429 rate limiting",
      "Zero-flash Obsidian Gold & Warm Ivory design system with persisted navigation layouts, responsive mobile drawer, and Three.js / WebGL2 particle visuals"
    ],
    architectureDetails: "Frontend: React 19, TypeScript, Vite, Tailwind CSS, Monaco Editor, Three.js (WebGL2), TanStack Query, STOMP/WebSocket. Backend: Java 21, Spring Boot 3.4, Spring Security (JWT + RBAC), Spring Data JPA, WebSocket/STOMP, OpenAPI/Swagger. Data & Infra: MySQL 8, Redis 7, H2 (zero-Docker dev mode), Judge0 CE, Docker Compose.",
    myContribution: "Engineered the end-to-end Java 21 / Spring Boot 3.4 backend and React 19 / TypeScript workspace, architected STOMP WebSocket 1v1 duels and live leaderboards with JWT/RBAC, integrated Dockerized Judge0 CE with per-user rate limiting and hidden test isolation, and built the Admin bulk importer, streak/achievement engine, and Three.js WebGL2 UI.",
    githubUrl: "https://github.com/ThulasiRam09/CodeArena-Competitive-Programming-Real-Time-1v1-Coding-Arena",
    liveUrl: ""
  },
  {
    id: "ai-code-reviewer",
    caseFileNumber: "CASE FILE #004",
    title: "AI Code Reviewer Bot (MyLifeCodeReviewerBot)",
    subtitle: "Automated Code Quality & Security Vulnerability Analyzer",
    category: "AI & Developer Tools",
    featured: true,
    isHighlight: false,
    badgeText: "AI Engineering",
    iconName: "Cpu",
    screenshotUrl: "/images/gallery/life_classroom.jpg",
    description: "An intelligent automated code analysis assistant that scans source code snippets to detect security bugs, syntax defects, and performance anti-patterns.",
    fullDescription: "MyLifeCodeReviewerBot bridges the gap between manual peer reviews and automated linting. By leveraging Large Language Model APIs and static analysis heuristics, it reads submitted code across Java, Python, and JavaScript, producing structured critique reports with code improvement suggestions, time complexity audits, and refactored snippets.",
    problemStatement: "Junior developers and students frequently write sub-optimal code with memory leaks, unclosed resources, or poor algorithmic efficiency without immediate guidance.",
    proposedSolution: "An AI-powered review bot that returns prioritized feedback categorized into Critical Vulnerabilities, Performance Optimizations, and Clean Code standards.",
    technologies: ["Python", "FastAPI", "AI APIs / LLM", "REST APIs", "Static Analysis", "Git"],
    features: [
      "Instant code review generation with line-by-line improvement suggestions",
      "Algorithmic time and space complexity evaluation (Big-O analysis)",
      "Security scanning for common vulnerabilities (hardcoded credentials, injection)",
      "Clean code recommendations adhering to SOLID and industry best practices"
    ],
    architectureDetails: "FastAPI REST service parsing incoming payload files, executing prompt engineering pipelines, and returning formatted markdown inspection reports.",
    myContribution: "Engineered prompt templates, built the REST API wrapper, and tuned response schemas for actionable developer recommendations.",
    githubUrl: "https://github.com/ThulasiRam09/MyLifeCodeReviewerBot.git",
    liveUrl: ""
  },
  {
    id: "talentcheck",
    caseFileNumber: "CASE FILE #005",
    title: "TalentCheck Dashboard",
    subtitle: "Agentic AI Skill Matcher & Candidate Qualification Platform",
    category: "AI & Full-Stack",
    featured: true,
    isHighlight: false,
    badgeText: "Live Deployed on Render",
    iconName: "Sparkles",
    screenshotUrl: "/images/gallery/thulasiram_hero.jpg",
    description: "An interactive Agentic AI dashboard that analyzes resumes against job descriptions to identify skill gaps, parse credentials, and generate tailored role recommendations.",
    fullDescription: "Built during an Agentic AI Hackathon and deployed live on Render, TalentCheck parses unstructured CV documents, vectorizes candidate skills, and compares them against target company requirements to produce an interactive readiness audit.",
    problemStatement: "Recruiters and job candidates waste hundreds of hours manually comparing resume skillsets with lengthy JD requirements.",
    proposedSolution: "An automated Agentic AI evaluation pipeline integrating a Python backend with a reactive Vite frontend hosted zero-downtime on Render.",
    technologies: ["Python", "FastAPI", "React.js", "Vite", "Agentic AI", "REST APIs", "Tailwind CSS"],
    features: [
      "Automated resume-to-job description skill gap analysis",
      "Text parsing pipelines evaluating qualifications & role recommendations",
      "Interactive candidate qualification scoring and strength mapping",
      "Live production deployment accessible on cloud infrastructure"
    ],
    architectureDetails: "FastAPI Python backend server orchestrates evaluation algorithms, streaming parsed match metrics to a Vite React UI.",
    myContribution: "Designed backend schemas, built evaluation endpoints, and connected the React frontend with interactive match visualizations.",
    githubUrl: "https://github.com/ThulasiRam09/TalentCheck",
    liveUrl: "https://talentcheck-dashboard-hsh5.onrender.com/"
  },
  {
    id: "hdi-predictor",
    caseFileNumber: "CASE FILE #006",
    title: "Human Development Index (HDI) Predictor",
    subtitle: "Machine Learning Predictive Analytics Web Application",
    category: "Machine Learning & Web",
    featured: true,
    isHighlight: false,
    badgeText: "SmartBridge ML Internship",
    iconName: "Brain",
    screenshotUrl: "/images/gallery/trip_sunset_lake.jpg",
    description: "A machine learning predictive application built during the SmartBridge AI/ML Internship that forecasts Human Development Index scores based on socio-economic metrics.",
    fullDescription: "Developed as part of the SmartBridge Artificial Intelligence and Machine Learning Virtual Internship (120 Hours). The web application ingests demographic, health, and economic indicators to predict national Human Development Index scores in real time using trained regression models deployed on Render.",
    problemStatement: "Estimating HDI trends across changing socio-economic policies requires automated multi-variable regression forecasting.",
    proposedSolution: "Trained Scikit-Learn predictive model integrated with a Python web framework and containerized on Render for instant score calculation.",
    technologies: ["Python", "Machine Learning", "Scikit-Learn", "Flask/REST APIs", "Data Analysis", "Render"],
    features: [
      "Predictive modeling using socio-economic and demographic features",
      "Exploratory Data Analysis (EDA) and feature correlation metrics",
      "Real-time prediction pipeline via REST API endpoints",
      "Interactive web UI for dynamic parameter input and score estimation"
    ],
    architectureDetails: "Scikit-Learn regression pipeline served via Python API, containerized on Render for zero-downtime web inference.",
    myContribution: "Conducted feature engineering and model training in Python, created the inference endpoints, and deployed the live web app.",
    githubUrl: "https://github.com/ThulasiRam09/Human-Development-Index-Predictor-",
    liveUrl: "https://human-development-index-predictor-1-pmwp.onrender.com/"
  },
  {
    id: "library-management",
    caseFileNumber: "CASE FILE #007",
    title: "Library Management System",
    subtitle: "Data Structure & OOP Book Inventory Platform",
    category: "Java & Algorithms",
    featured: false,
    isHighlight: false,
    badgeText: "Core Java & DSA",
    iconName: "BookOpen",
    screenshotUrl: "/images/gallery/life_classroom.jpg",
    description: "A Core Java desktop system utilizing efficient data structures and object-oriented principles to streamline book issue, return, search, and member records.",
    fullDescription: "Demonstrates Core Java principles and data structure efficiency. Implements complete CRUD operations for books and members with O(1) average lookup times utilizing Java Collections Framework.",
    problemStatement: "Manual record-keeping in institutional libraries leads to misplaced inventory, overdue book tracking errors, and slow lookup speeds.",
    proposedSolution: "A modular Java application with encapsulated domain models, HashMap indexing for instant retrieval, and automated issue/return date calculations.",
    technologies: ["Core Java", "Data Structures", "Java Collections", "OOP", "CRUD Operations"],
    features: [
      "Optimized data structures achieving O(1) average lookup time",
      "Complete CRUD operations for book inventory and member management",
      "Encapsulated domain models (Book, User, Transaction) with inheritance",
      "Automated issue and return workflows with due date verification"
    ],
    architectureDetails: "Java Collections Framework (HashMap, ArrayList) utilized for in-memory indexing with clean separation of concerns.",
    myContribution: "Engineered the in-memory indexing logic, built search filters, and implemented strict boundary exception handling.",
    githubUrl: "https://github.com/ThulasiRam09",
    liveUrl: ""
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: "Code2",
    tagline: "Core engineering dialects",
    skills: [
      { name: "Java", level: "Primary Expertise", description: "Core Java, OOP, Collections Framework, Multithreading, Concurrency, File Handling, Exception Handling", highlight: true },
      { name: "SQL (MySQL)", level: "Proficient", description: "Complex Joins, Subqueries, Normalization, ACID Transactions, Indexing", highlight: true },
      { name: "Python", level: "Proficient", description: "AI/ML Integration, Data Pipelines, REST APIs, Fast Automation Scripts" },
      { name: "JavaScript", level: "Competent", description: "ES6+, DOM Manipulation, Asynchronous Fetch, Event-driven Logic" }
    ]
  },
  {
    title: "Java & Backend Architecture",
    icon: "Server",
    tagline: "Server-side microservices & ORM",
    skills: [
      { name: "Spring Boot", level: "Primary Framework", description: "RESTful Web Services, Dependency Injection, Auto-configuration, Actuator", highlight: true },
      { name: "Spring Data JPA", level: "Proficient", description: "Repository Pattern, Custom Queries, Pagination, Transaction Boundaries", highlight: true },
      { name: "Hibernate", level: "Proficient", description: "Entity Mapping, ORM Lifecycle, Lazy/Eager Loading, Caching" },
      { name: "REST APIs", level: "Proficient", description: "RESTful Endpoint Architecture, JSON Serialization, HTTP Status Codes", highlight: true },
      { name: "JDBC", level: "Proficient", description: "Database Connectivity, PreparedStatements, Connection Management, SQL Injection Defense", highlight: true },
      { name: "Spring MVC", level: "Competent", description: "Model-View-Controller architecture, Request Mapping, Form Binding" }
    ]
  },
  {
    title: "Database Systems",
    icon: "Database",
    tagline: "Relational storage & transactional integrity",
    skills: [
      { name: "MySQL", level: "Primary DBMS", description: "Relational Schema Design, Foreign Keys, Index Optimization, Prepared Statements", highlight: true },
      { name: "H2 Database", level: "Competent", description: "In-memory testing, lightweight microservices prototyping" },
      { name: "DBMS Fundamentals", level: "Proficient", description: "ACID Properties, Normalization (1NF–3NF), Concurrency Control" },
      { name: "CS & System Design", level: "Proficient", description: "Object-Oriented Programming (OOP), Data Structures & Algorithms, System Design Fundamentals" }
    ]
  },
  {
    title: "Web & Frontend",
    icon: "Globe",
    tagline: "Responsive client-side interfaces",
    skills: [
      { name: "HTML5", level: "Proficient", description: "Semantic markup, Accessibility, Responsive Document Structure" },
      { name: "CSS3 & Tailwind CSS", level: "Proficient", description: "Utility-first design, Flexbox, Grid, Custom Keyframes, Dark Mode", highlight: true },
      { name: "React.js (Vite)", level: "Working Knowledge", description: "Component architecture, State Management, Custom Hooks, Single-page applications" }
    ]
  },
  {
    title: "Tools & DevOps Arsenal",
    icon: "Wrench",
    tagline: "Productivity, version control & testing",
    skills: [
      { name: "Git & GitHub", level: "Proficient", description: "Version Control, Branching, Pull Requests, Repository Management", highlight: true },
      { name: "Postman", level: "Proficient", description: "API Endpoint Testing, Header Inspection, Request Payloads, Mocking" },
      { name: "IntelliJ IDEA", level: "Primary IDE", description: "Java & Spring Boot development, Maven/Gradle integration, Debugging", highlight: true },
      { name: "VS Code", level: "Proficient", description: "Frontend, Python, and Full-Stack development" },
      { name: "MySQL Workbench", level: "Proficient", description: "Visual Schema Modeling, Query Execution, Database Administration" },
      { name: "Eclipse", level: "Competent", description: "Java Enterprise development and debugging tools" }
    ]
  }
];

export const galleryItems: GalleryItem[] = [
  // 1. Myself & My Life
  {
    id: "life-1",
    title: "Thulasiram — Portrait Under Nature",
    category: "myself",
    categoryLabel: "Myself & Life",
    location: "Tirupati, India",
    caption: "Grounding myself in nature between intensive coding and backend problem-solving sessions.",
    imageUrl: "/images/gallery/thulasiram_hero.jpg",
    featured: true
  },
  {
    id: "life-2",
    title: "Night Rides & Reflections",
    category: "myself",
    categoryLabel: "Myself & Life",
    location: "Tirupati, India",
    caption: "Late evening rides around the quiet town after hours of debugging Spring Boot endpoints.",
    imageUrl: "/images/gallery/life_scooter_night.jpg"
  },
  {
    id: "life-3",
    title: "Moments of Stillness",
    category: "myself",
    categoryLabel: "Myself & Life",
    location: "Campus Roadside, SVCE",
    caption: "Taking a breather roadside; balancing academic rigor with personal clarity.",
    imageUrl: "/images/gallery/life_curb_chill.jpg"
  },
  {
    id: "life-4",
    title: "Digital Art & Creative Persona",
    category: "myself",
    categoryLabel: "Myself & Life",
    location: "Digital Canvas",
    caption: "An artistic stylized anime illustration celebrating the developer lifestyle.",
    imageUrl: "/images/gallery/life_anime_art.jpg"
  },
  {
    id: "life-5",
    title: "Classroom & College Studies",
    category: "myself",
    categoryLabel: "Myself & Life",
    location: "SVCE Computer Science Hall",
    caption: "Focused discussions and study sessions in the computer science classrooms.",
    imageUrl: "/images/gallery/life_classroom.jpg"
  },
  {
    id: "life-6",
    title: "Candid College Corridor",
    category: "myself",
    categoryLabel: "Myself & Life",
    location: "SVCE College Corridors",
    caption: "Spontaneous laughter and candid moments between lectures.",
    imageUrl: "/images/gallery/life_college_fun.jpg"
  },

  // 2. Marina Beach, Chennai
  {
    id: "beach-1",
    title: "Walking into Marina Waves",
    category: "beach",
    categoryLabel: "Marina Beach, Chennai",
    location: "Marina Beach, Chennai",
    caption: "Listening to the roar of the Bay of Bengal surf along the famous Marina shoreline.",
    imageUrl: "/images/gallery/beach_marina_waves_walk.jpg",
    featured: true
  },
  {
    id: "life-royal-enfield",
    title: "Royal Enfield & Open Roads",
    category: "myself",
    categoryLabel: "Myself & Life",
    location: "Tirupati, India",
    caption: "Unwinding outdoors alongside the orange Royal Enfield between intense backend architecture and competitive programming builds.",
    imageUrl: "/images/gallery/royal_enfield_ride.jpg",
    featured: true
  },
  {
    id: "beach-3",
    title: "Surf & Solitude",
    category: "beach",
    categoryLabel: "Marina Beach, Chennai",
    location: "Marina Beach, Chennai",
    caption: "The cool surf washing over the sands of Chennai; unwinding after coding sprints.",
    imageUrl: "/images/gallery/beach_marina_surf.jpg"
  },

  // 3. Tirumala Steps & Nature Trips
  {
    id: "trip-1",
    title: "Tirumala Temple Pilgrimage — Lord Hanuman",
    category: "trips",
    categoryLabel: "Tirumala & Trips",
    location: "Tirumala Hills, Tirupati",
    caption: "Standing humbly before the colossal Lord Hanuman statue along the sacred Tirumala hill paths.",
    imageUrl: "/images/gallery/trip_tirumala_hanuman.jpg",
    featured: true
  },
  {
    id: "trip-2",
    title: "Gazing into the Canopy",
    category: "trips",
    categoryLabel: "Tirumala & Trips",
    location: "Seshachalam Hills, Tirupati",
    caption: "Surrounded by lush green trees reaching into the sky; pure serenity.",
    imageUrl: "/images/gallery/trip_nature.jpg"
  },
  {
    id: "trip-3",
    title: "Sunset Silhouette at the Lake",
    category: "trips",
    categoryLabel: "Tirumala & Trips",
    location: "Rayalaseema Reservoirs",
    caption: "Watching the sun dip behind the distant hills across the serene lake water.",
    imageUrl: "/images/gallery/trip_sunset_lake.jpg"
  },
  {
    id: "trip-zoo",
    title: "Wildlife & Elephant Sanctuary",
    category: "trips",
    categoryLabel: "Tirumala & Trips",
    location: "Sri Venkateswara Zoological Park",
    caption: "Connecting with majestic wildlife and elephants at the SV Zoological Park during weekend trips.",
    imageUrl: "/images/gallery/trip_zoo_elephants.jpg"
  },

  // 4. Beyond Code: With Friends
  {
    id: "friends-1",
    title: "Brotherhood & College Celebration",
    category: "friends",
    categoryLabel: "With Friends",
    location: "Celebration Convention Hall",
    caption: "United with college peers and closest friends celebrating milestones together beyond the code editor.",
    imageUrl: "/images/gallery/friends_college_hall.jpg",
    featured: true
  }
];

export const educationData: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Sri Venkateswara College of Engineering (SVCE)",
    location: "Tirupati, Andhra Pradesh, India",
    period: "Sep 2023 – Present",
    score: "9.2 / 10",
    scoreLabel: "Cumulative CGPA",
    highlights: [
      "Maintained top-tier academic standing with 9.2 CGPA across rigorous computer science curricula",
      "Specialized in Core Java, Database Management Systems, Operating Systems, and Object-Oriented Software Design",
      "Active competitive programmer with 300+ solved algorithmic problems on LeetCode"
    ]
  },
  {
    degree: "Intermediate MPC (Maths, Physics, Chemistry)",
    institution: "Sri Chaitanya Junior College",
    location: "Tirupati, Andhra Pradesh, India",
    period: "Jul 2021 – Mar 2023",
    score: "93.6%",
    scoreLabel: "Board Percentage",
    highlights: [
      "Achieved 93.6% aggregate score in state board examinations",
      "Formed strong analytical foundation in advanced mathematics, logical reasoning, and physical problem solving"
    ]
  }
];

export const experienceData: ExperienceItem[] = [
  {
    role: "Java Backend Intern — Infosys Springboard Internship 7.0",
    organization: "Infosys Springboard",
    period: "Aug 2026 – Oct 2026",
    badge: "Enterprise Java",
    type: "internship",
    description: [
      "Developed REST APIs in Spring Boot for employees to submit purchase requisitions visible to managers for approval, and for admins to add and remove vendors, enforced through role-based access control.",
      "Developed layered architecture (Controller, Service, Repository, Entity) with global exception handling and audit logging of all approvals."
    ],
    technologies: ["Spring Boot", "Spring Data JPA", "Hibernate", "MySQL", "REST APIs", "Java"]
  },
  {
    role: "AI & ML Virtual Intern",
    organization: "SmartBridge",
    period: "2 Months (120 Hours)",
    badge: "Machine Learning",
    type: "internship",
    description: [
      "Built and deployed the Human Development Index (HDI) Predictor web application using Python, Scikit-Learn regression models, and Render.",
      "Engineered data pipelines, conducted correlation analysis on socio-economic indicators, and deployed live inference endpoints."
    ],
    technologies: ["Python", "Machine Learning", "Scikit-Learn", "Render", "Data Analysis"]
  },
  {
    role: "Agentic AI Hackathon Builder",
    organization: "Agentic AI Hackathon",
    period: "2024",
    badge: "Hackathon Builder",
    type: "hackathon",
    description: [
      "Architected TalentCheck, an Agentic AI resume evaluation dashboard deployed live on Render.",
      "Implemented intelligent text parsing pipelines that evaluate candidate qualifications against job descriptions with real-time scoring."
    ],
    technologies: ["Python", "FastAPI", "React.js", "Agentic AI", "Render"]
  },
  {
    role: "Software Development Intern",
    organization: "CodSoft",
    period: "2024",
    badge: "Software Engineering",
    type: "internship",
    description: [
      "Developed modular Java applications focusing on Object-Oriented Programming (OOP) clean architecture, encapsulation, and Git workflow.",
      "Created structured software solutions adhering to clean coding standards and unit-tested components."
    ],
    technologies: ["Core Java", "OOP Design", "Git", "Software Architecture"]
  },
  {
    role: "Competitive Coding & Algorithmic Problem Solver",
    organization: "LeetCode Platform (@ThulasiRam1285)",
    period: "2023 – Present",
    badge: "300+ Solved",
    type: "achievement",
    description: [
      "Solved 300+ algorithmic challenges across Arrays, Strings, Linked Lists, Deque, Monotonic Stack, Queue, Trees, Graphs, and Dynamic Programming.",
      "Practiced continuous time-and-space optimization in Java, mastering two-pointer, sliding window, and divide-and-conquer techniques."
    ],
    technologies: ["Core Java", "Data Structures", "Algorithms", "Optimization"]
  }
];

export const certificationsData: CertificationItem[] = [
  {
    id: "infosys-procurement",
    title: "Internship 7.0 (B3) Development of Smart Procurement & Purchase Order Management System",
    issuer: "Infosys Springboard",
    duration: "Aug 14, 2026 – Oct 20, 2026",
    date: "November 12, 2026",
    category: "Enterprise Java & Spring Boot",
    skillsCovered: ["Spring Boot", "Purchase Order Management", "Hibernate", "REST APIs", "MySQL", "System Architecture"],
    verified: true,
    driveLink: "https://drive.google.com/drive/folders/1LTNeaS6zc8IZmTO6Q0lWTnvtMpFo0lzS",
    imageUrl: "/images/certificates/cert_infosys.jpg"
  },
  {
    id: "smartbridge-aiml",
    title: "Short-Term Virtual Internship Program on Artificial Intelligence and Machine Learning",
    issuer: "Andhra Pradesh State Council of Higher Education (APSCHE) & SmartBridge",
    duration: "2 Months / 120 Hours (VIP-AIML-2026-2394)",
    date: "August 03, 2026",
    category: "AI & Machine Learning",
    skillsCovered: ["Artificial Intelligence", "Machine Learning", "Python", "Data Modeling", "Model Deployment", "Regression"],
    verified: true,
    driveLink: "https://drive.google.com/drive/folders/1LTNeaS6zc8IZmTO6Q0lWTnvtMpFo0lzS",
    imageUrl: "/images/certificates/cert_smartbridge.jpg"
  },
  {
    id: "bytexl-algorithms",
    title: "Internship in Competitive Programming and Advanced Algorithmic Techniques",
    issuer: "byteXL & Sri Venkateswara College of Engineering (SVCE)",
    duration: "20th May 2026 – 4th July 2026",
    date: "July 2026",
    category: "Data Structures & Algorithms",
    skillsCovered: ["Competitive Programming", "Advanced Algorithms", "Dynamic Programming", "Graph Theory", "DSA Optimization"],
    verified: true,
    driveLink: "https://drive.google.com/drive/folders/1LTNeaS6zc8IZmTO6Q0lWTnvtMpFo0lzS",
    imageUrl: "/images/certificates/cert_bytexl.jpg"
  },
  {
    id: "cisco-networking",
    title: "CCNA: Introduction to Networks (Networking Academy Program)",
    issuer: "Cisco Networking Academy & SVCE",
    duration: "Credential ID: fe1767ff-4523-4862-bdd0-8aa885c5cd7e",
    date: "20 Apr 2026",
    category: "Networking & Infrastructure",
    skillsCovered: ["TCP/IP", "Network Protocols", "Switching & Routing", "Subnetting", "Network Architecture"],
    verified: true,
    driveLink: "https://drive.google.com/drive/folders/1LTNeaS6zc8IZmTO6Q0lWTnvtMpFo0lzS",
    imageUrl: "/images/certificates/cert_cisco.jpg"
  },
  {
    id: "codsoft-java",
    title: "Virtual Internship Program in Java Programming",
    issuer: "CodSoft (Certificate ID: 753526b)",
    duration: "4 Weeks (10/06/2026 to 10/07/2026)",
    date: "11/07/2026",
    category: "Java Software Engineering",
    skillsCovered: ["Core Java", "OOP Design Patterns", "Data Structures", "Modular Programming", "Git Workflow"],
    verified: true,
    driveLink: "https://drive.google.com/drive/folders/1LTNeaS6zc8IZmTO6Q0lWTnvtMpFo0lzS",
    imageUrl: "/images/certificates/cert_codsoft.jpg"
  },
  {
    id: "wadhwani-ignite",
    title: "Certificate of Content Completion — Ignite India",
    issuer: "Wadhwani Foundation & SVCE",
    duration: "42 Hours Intensive Training",
    date: "October 10, 2025",
    category: "Entrepreneurship & Innovation",
    skillsCovered: ["Entrepreneurial Skills", "Ideation", "Business Modeling", "Financial Planning", "Execution Strategy"],
    verified: true,
    driveLink: "https://drive.google.com/drive/folders/1LTNeaS6zc8IZmTO6Q0lWTnvtMpFo0lzS",
    imageUrl: "/images/certificates/cert_wadhwani.jpg"
  }
];

export const leetcodeTopics = [
  { topic: "Arrays & Strings", count: "100+" },
  { topic: "Linked Lists & Deque", count: "45+" },
  { topic: "Trees & Binary Search", count: "50+" },
  { topic: "Monotonic Stack & Queue", count: "40+" },
  { topic: "Dynamic Programming & Hashing", count: "65+" }
];
