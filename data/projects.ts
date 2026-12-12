export interface Project {
  id: string;
  numId: number;
  title: string;
  category: string;
  projectType: string;
  type: 'personal' | 'collab';
  role: string;
  image: string;
  problem: string;
  descHeading: string;
  desc: string;
  outcomes: string[];
  metrics: string;
  stack: string[];
}

export const projectsData: Record<string, Project> = {
  "autobike": {
    id: "autobike",
    numId: 1,
    title: "Qodex AutoBike",
    category: "Mobile Application",
    projectType: "Built By Me (Solo Project)",
    type: "personal",
    role: "Solo Mobile Architect & Flutter Developer",
    image: "/assets/images/project_autobike.jpg",
    problem: "Manual showroom management makes tracking bikes, customers, sales, and outstanding payments difficult.",
    descHeading: "Architecture & Technical Overview",
    desc: "Built with a modular architecture using Provider for state management and Supabase for backend, authentication, and database operations.",
    outcomes: [
      "Centralized showroom management into a single mobile dashboard.",
      "Organized bike inventory and comprehensive customer records.",
      "Simplified sales tracking and real-time profit analytics.",
      "Improved visibility and tracking of outstanding credit (udhar) payments."
    ],
    metrics: "Production-ready dealership management system covering inventory, sales, and customer khata.",
    stack: ["Flutter", "Dart", "Provider", "Supabase", "Firebase"]
  },
  "cafeflow": {
    id: "cafeflow",
    numId: 2,
    title: "Qodex CafeFlow",
    category: "Desktop Application",
    projectType: "Built By Me (Solo Project)",
    type: "personal",
    role: "Solo Desktop & POS Developer",
    image: "/assets/images/project_cafeflow.jpg",
    problem: "Manual order processing and record-keeping make daily cafe operations time-consuming and difficult to manage.",
    descHeading: "Architecture & Technical Overview",
    desc: "Developed using a modular application structure, Provider for state management, and SQLite for local data storage with integrated ESC/POS thermal receipt printing.",
    outcomes: [
      "Simplified cafe sales and order workflows.",
      "Organized product catalog and shift transaction records.",
      "Centralized 100% offline-first local data management.",
      "Streamlined everyday POS workflows with instant thermal receipt printing."
    ],
    metrics: "100% Offline-First POS, zero internet required, instant thermal print, live shift tracking.",
    stack: ["Flutter", "Dart", "Provider", "SQLite", "ESC/POS", "Windows"]
  },
  "qodex-web": {
    id: "qodex-web",
    numId: 3,
    title: "Qodex Software: Company Website",
    category: "Web Application / Agency Website",
    projectType: "Built By Me (Solo Project)",
    type: "personal",
    role: "Founder & Lead Full-Stack Engineer",
    image: "/assets/images/project_qodex_website.jpg",
    problem: "Qodex Software needed a professional online presence to win clients in the USA and UAE. The goal was a fast, trustworthy, search-friendly website that turns visitors into leads.",
    descHeading: "Architecture & Technical Overview",
    desc: "Multi-section marketing site built with Next.js 14/15: Hero, Services, About, Portfolio, Pricing, Contact. SEO-first setup with comprehensive metadata and Google Search Console integration. Fully responsive UI with a glass-style navbar, an animated hero, and conversion CTAs ('Start a Project', 'Book a Meeting'). Deployed on Vercel with a custom domain configured through Namecheap.",
    outcomes: [
      "Live in production on a custom domain.",
      "Fully indexed and tracked through Google Search Console.",
      "Optimized for international conversion with clear CTAs and appointment booking."
    ],
    metrics: "Live in Production on Custom Domain, Indexed on Google Search Console, High PageSpeed score.",
    stack: ["Next.js", "React", "TypeScript", "TailwindCSS", "Vercel", "Google Search Console", "Namecheap"]
  },
  "event-system": {
    id: "event-system",
    numId: 4,
    title: "Event Management System",
    category: "Mobile Application",
    projectType: "Built By Me (Solo Project)",
    type: "personal",
    role: "Solo Mobile Developer & UI Designer",
    image: "/assets/images/project_event_management.jpg",
    problem: "Managing event information and related activities manually can be time-consuming and difficult to organize.",
    descHeading: "Architecture & Technical Overview",
    desc: "Developed using Flutter with Provider for state management and Firebase for backend services, real-time ticket booking, and data integration.",
    outcomes: [
      "Organized event-related information and multi-category event discovery.",
      "Simplified event discovery, nearby venue mapping, and ticket booking workflows.",
      "Integrated seamless Firebase cloud authentication and data services.",
      "Improved application structure and user experience for event attendees and organizers."
    ],
    metrics: "Instant event discovery, nearby venue mapping, and easy ticket booking & management.",
    stack: ["Flutter", "Dart", "Provider", "Firebase", "Firestore", "Authentication"]
  },
  "noor": {
    id: "noor",
    numId: 5,
    title: "Noor (نور) — Bilingual Mental Wellness App",
    category: "Mobile Application / HealthTech",
    projectType: "Built By Me (Solo Project)",
    type: "personal",
    role: "Founder & Lead Mobile Engineer",
    image: "/assets/images/project_noor.jpg",
    problem: "Pakistan mein 24M log mental health support chahte hain, lekin 90% ko ilaaj nahi milta. Stigma, cost aur language barriers sabse bade masle hain, aur existing apps English-only aur USD mein hain.",
    descHeading: "Architecture & Technical Overview",
    desc: "Flutter app with Supabase backend (anonymous auth, real-time peer circles, Row Level Security). English aur Urdu (RTL) do alag editions hain. 12-segment onboarding user ko sahi peer circle mein assign karta hai, aur crisis screen hamesha available hai.",
    outcomes: [
      "Built full interactive prototype (mood tracker, 5 clinically-backed exercises, peer circles).",
      "Scaffolded clean Flutter structure, strategy documentation, and investor pitch deck.",
      "Selected and applied for National Incubation Center (NIC) Hyderabad Cohort 9.",
      "Entire architecture operates at PKR 0/month in pre-launch stage."
    ],
    metrics: "100% Anonymous, Urdu-First & English, PKR 0/month operating cost, NIC Hyderabad Cohort 9 applicant.",
    stack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Realtime", "PostHog", "Sentry", "Noto Nastaliq Urdu"]
  },
  "milkar-chalo": {
    id: "milkar-chalo",
    numId: 6,
    title: "MilKar Chalo — Ride-Sharing Mobile App",
    category: "Mobile Application & Web Platform",
    projectType: "Collaborative Project",
    type: "collab",
    role: "Core Mobile & Backend Contributor (Team Project)",
    image: "/assets/images/project_milkar_chalo.png",
    problem: "Informal ride-sharing methods lack organized driver verification, booking management, and live ride tracking.",
    descHeading: "My Contribution & Engineering",
    desc: "Developed driver onboarding and vehicle registration flows. Fixed ride posting, search, and booking workflows. Implemented booking request Accept/Reject functionality. Developed admin driver approval and management features. Integrated Google Maps and Socket.IO for real-time live ride tracking. Worked on REST APIs, database migrations, and authentication.",
    outcomes: [
      "Completed the end-to-end ride booking and tracking workflow.",
      "Enabled admin management of pending and approved drivers.",
      "Fixed 6 reported critical application bugs.",
      "Automated database migrations and handed over project through GitHub with setup documentation."
    ],
    metrics: "Full end-to-end ride booking completed, live Socket.IO & GPS tracking, 6 critical bugs resolved.",
    stack: ["Flutter", "Dart", "Node.js", "Express.js", "Socket.IO", "MySQL", "Google Maps", "JWT", "Flutter Web", "Postman"]
  },
  "flacron": {
    id: "flacron",
    numId: 7,
    title: "Flacron Auto Social — AI Social Media Automation",
    category: "SaaS Platform & AI Automation",
    projectType: "Collaborative Project",
    type: "collab",
    role: "Backend Lead & Cloud Architect (Team Project)",
    image: "/assets/images/project_flacron.jpg",
    problem: "Businesses manage Facebook, Instagram, X and LinkedIn in separate tools. Flacron Auto Social brings content creation, scheduling, analytics and team approval into one workspace.",
    descHeading: "My Contribution & Cloud Architecture",
    desc: "Built the entire Firebase backend (31 Cloud Functions in TypeScript): role-based team workspaces, OAuth for Meta, X and LinkedIn with encrypted tokens, scheduled auto-publishing with retries, Stripe billing integration, and Gemini AI content generation.",
    outcomes: [
      "Secure multi-tenant backend with zero TypeScript compile errors.",
      "Automated workspace provisioning for new users upon signup.",
      "Streamlined team collaboration with multi-network approval and publishing controls."
    ],
    metrics: "31 TypeScript Cloud Functions, 0 compile errors, automated multi-network publishing, AI content generation.",
    stack: ["Firebase Cloud Functions", "TypeScript", "Firestore", "Stripe", "Gemini API", "Meta Graph API", "X API", "LinkedIn API", "Flutter"]
  }
};

export const allProjectsList = Object.values(projectsData);
export const soloProjectsList = allProjectsList.filter(p => p.type === 'personal');
export const collabProjectsList = allProjectsList.filter(p => p.type === 'collab');
