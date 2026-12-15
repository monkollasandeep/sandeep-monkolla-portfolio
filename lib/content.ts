export const personal = {
  name: "Sandeep Monkolla",
  role: "Software Engineer",
  email: "monkollasandeep3@gmail.com",
  linkedin: "https://www.linkedin.com/in/monkolla-sandeep",
  github: "https://github.com/monkollasandeep",
  location: "Bengaluru, India"
};

export type Project = {
  id: string;
  number: string;
  title: string;
  kind: string;
  category: "Amazon" | "Earlier Work" | "Independent";
  summary: string;
  description: string;
  contribution: string[];
  stack: string[];
  accent: "blue" | "violet" | "teal" | "amber";
  mark: string;
};

export const projects: Project[] = [
  {
    id:"fintalk",number:"01",title:"FinTalk",kind:"AI-powered financial Q&A",category:"Amazon",
    summary:"An intuitive conversational interface for navigating complex financial questions with AI.",
    description:"Built a React and TypeScript experience that brings service-specific financial intelligence into a cohesive chat interface. The work spans conversation history, contextual prompts, response rendering, feedback and document export.",
    contribution:["Designed and developed frontend conversation workflows and reusable chat components.","Integrated AWS AppSync GraphQL services and service-specific response handling.","Created admin configuration interfaces and PDF/DOCX export experiences."],
    stack:["React","TypeScript","GraphQL","AWS AppSync","AWS CDK"],accent:"violet",mark:"✳"
  },
  {
    id:"aida",number:"02",title:"AIDA",kind:"Financial anomaly intelligence",category:"Amazon",
    summary:"A workspace to investigate, review and understand AI- and rule-detected financial anomalies.",
    description:"Owned key frontend experiences for an enterprise anomaly detection platform, connecting review workflows and administrative interfaces to APIs while integrating with a larger micro-frontend ecosystem.",
    contribution:["Built interactive anomaly dashboards and review workflows.","Developed user feedback and administration experiences.","Integrated APIs, authentication and cloud deployment workflows."],
    stack:["React","TypeScript","Micro-frontends","AWS","REST APIs"],accent:"blue",mark:"◈"
  },
  {
    id:"magicops",number:"03",title:"MagicOps.AI",kind:"Video-to-SOP automation",category:"Independent",
    summary:"Turning process recordings into practical, structured operating procedures.",
    description:"An independent exploration into reducing repetitive process documentation. The prototype converts screen recordings into step-by-step SOPs with captured frames, customizable detail and export options.",
    contribution:["Combined video processing, OCR and language models into an end-to-end prototype.","Added content previews, structured steps, screenshot extraction and PII-redaction workflows.","Recognized among the Top 5 projects in an internal innovation initiative."],
    stack:["Python","Streamlit","FFmpeg","OCR","LLMs"],accent:"teal",mark:"✦"
  },
  {
    id:"fpaone",number:"04",title:"FPAOne AI Hub",kind:"Enterprise AI platform interfaces",category:"Amazon",
    summary:"Connected experiences across internal financial AI tools in a unified interface.",
    description:"Developed platform UI capabilities for managing service connections and embedding independent applications inside a host experience.",
    contribution:["Built configuration interfaces for service and MCP endpoint connections.","Developed micro-frontend host integrations and reusable controls.","Collaborated on platform integration and deployment readiness."],
    stack:["React","TypeScript","Module Federation","AWS"],accent:"amber",mark:"⌘"
  }
  ,
  {
    id:"obituary-writer",number:"05",title:"Obituary Writer",kind:"Rich-content publishing experience",category:"Earlier Work",
    summary:"A thoughtful editing experience for creating and publishing meaningful obituary tributes.",
    description:"Worked on a family-facing obituary writing module, focusing on clear user flows for entering content, adding photographs, and preparing tributes for publication.",
    contribution:["Developed responsive React user interfaces for rich text and photo-based content.","Connected UI flows with backend APIs for content handling and submission.","Worked on validation and usability for multi-step content-authoring experiences."],
    stack:["React","JavaScript","Node.js","REST APIs"],accent:"violet",mark:"✎"
  },
  {
    id:"oneportal",number:"06",title:"OnePortal",kind:"Event and service workflows",category:"Earlier Work",
    summary:"Web workflows that simplify event management and service coordination.",
    description:"Contributed to a web-based portal built around event and operational workflows, with responsive frontend experiences and backend integrations.",
    contribution:["Implemented interface components and form-driven workflows.","Integrated Node.js services and third-party APIs.","Collaborated across design, QA and engineering on iterative feature delivery."],
    stack:["React","Node.js","REST APIs"],accent:"blue",mark:"⌗"
  },
  {
    id:"family-portal",number:"07",title:"Family Portal",kind:"Consumer-facing web platform",category:"Earlier Work",
    summary:"Accessible, responsive tools for family-oriented content and event experiences.",
    description:"Built and maintained parts of a user-facing family platform, including content-oriented modules and workflows connected to supporting services.",
    contribution:["Developed responsive layouts and reusable React components.","Integrated forms, validations and backend-connected functionality.","Supported debugging, refinements and product delivery."],
    stack:["React","JavaScript","Node.js","REST APIs"],accent:"teal",mark:"◇"
  },
  {
    id:"care-platform",number:"08",title:"Care.com Platform Operations",kind:"Production reliability and engineering",category:"Earlier Work",
    summary:"Keeping large-scale consumer-facing services reliable through engineering and operational ownership.",
    description:"Supported production application reliability by investigating incidents, tracing API and frontend behavior, and coordinating fixes and releases in a cross-functional environment.",
    contribution:["Investigated production issues with monitoring and diagnostic tools.","Analyzed API, UI and data issues and collaborated on fixes.","Helped coordinate release reviews, triage and follow-up improvements."],
    stack:["React","Node.js","REST APIs","Splunk","Amplitude"],accent:"amber",mark:"◎"
  },
  {
    id:"ishq",number:"09",title:"Ishq Dating App",kind:"Consumer product UI",category:"Earlier Work",
    summary:"An early-career product experience building mobile-friendly interactions and responsive web interfaces.",
    description:"Worked on user-interface features for a dating product, developing interactive React experiences and integrating external services.",
    contribution:["Built and refined frontend components and layouts.","Integrated third-party APIs for application features.","Supported issue fixes, testing and iterative delivery."],
    stack:["React","JavaScript","CSS","REST APIs"],accent:"violet",mark:"♡"
  }

];

export const experience = [
  {company:"Amazon · Global Financial Technology (GFT)",role:"Full Stack Developer",period:"Jul 2026 — Present",description:"Developing enterprise financial technology experiences spanning AI-enabled applications, anomaly investigation, micro-frontends and cloud-connected workflows.",points:["React and TypeScript application ownership","GraphQL and API integrations","AWS deployment and platform integration"]},
  {company:"Veltris (WestAgile Labs)",role:"Associate Technical Lead — TechOps",period:"Sep 2023 — Jun 2026",description:"Led application support and operational engineering across production platforms, coordinating debugging, incident response, releases and improvements.",points:["Production triage and root-cause analysis","Splunk and Amplitude monitoring","Release coordination and technical mentorship"]},
  {company:"WestAgile Labs",role:"Software Engineer",period:"Oct 2021 — Aug 2023",description:"Developed React interfaces and integrated Node.js-backed services for portals and user-facing workflows, collaborating through design, testing and deployment.",points:["Responsive frontend development","Node.js and REST API integration","Family Portal and OnePortal features"]},
  {company:"StackAvenue Technologies",role:"Software Engineer",period:"May 2021 — Sep 2021",description:"Worked on interactive React-based product interfaces and third-party API integrations, contributing to feature delivery and debugging.",points:["React component development","Third-party API integrations","Consumer-facing application UI"]}
];

export const skillGroups = [
  {title:"Frontend engineering",items:["React","Next.js","TypeScript","JavaScript","HTML & CSS","Responsive design"]},
  {title:"Architecture & APIs",items:["Micro-frontends","Module Federation","Node.js","REST APIs","GraphQL","AWS AppSync"]},
  {title:"Cloud & tooling",items:["AWS","CDK","S3","CloudFront","CI/CD","Git"]},
  {title:"AI & exploration",items:["LLM interfaces","Python","Workflow automation","OCR","Prompt engineering"]}
];

/**
 * Community and collaborative work: summaries are based on project planning/design
 * materials. These descriptions intentionally don't assert sole implementation
 * or public launch; review before publishing specific clients or artifacts.
 */
export type CommunityProject = {
  title: string;
  kind: string;
  summary: string;
  focus: string[];
  phase: "Concept & implementation support" | "Product ideation & design";
};
export const communityProjects: CommunityProject[] = [
  {title:"HoldMyPlace",kind:"Event experience platform",summary:"A platform concept connecting organizers, attendees and vendors across event discovery, bookings and service requests.",focus:["Product concept","UX flows","Frontend & backend guidance"],phase:"Concept & implementation support"},
  {title:"Blood Guard",kind:"Blood donation coordination",summary:"A community-focused system for donors, camps, blood centers and organizations, with role-specific administration workflows.",focus:["Solution ideation","System design","UI & API guidance"],phase:"Concept & implementation support"},
  {title:"DigiSmart Market",kind:"Agricultural marketplace",summary:"A produce-market workflow connecting market administrators, vendors and agricultural supply stakeholders.",focus:["Platform ideation","Workflow design","Full-stack guidance"],phase:"Concept & implementation support"},
  {title:"ShareThingsToEarn",kind:"Peer-to-peer sharing",summary:"A reuse-focused sharing and rental experience with item listings, requests, approvals and account management.",focus:["Product ideation","User journeys","Architecture support"],phase:"Concept & implementation support"},
  {title:"EndShelf",kind:"Marketplace for everyday goods",summary:"Vendor and customer journeys for product discovery, orders, fulfillment coordination and dispute management.",focus:["Product concept","UX and architecture","Implementation support"],phase:"Concept & implementation support"},
  {title:"OneApplication",kind:"Job application workspace",summary:"A consolidated space for tracking applications, exploring opportunities and coordinating consultant-assisted job searches.",focus:["Product direction","Experience design","System guidance"],phase:"Concept & implementation support"},
  {title:"My Finance Buddy",kind:"Personal finance management",summary:"A personal-finance application concept covering income, expenses, savings and investment tracking.",focus:["Idea development","Data workflows","Product design"],phase:"Concept & implementation support"},
  {title:"Farm Notes",kind:"Farm activity management",summary:"An organized way to track crops, livestock, farm tasks and related records across day-to-day operations.",focus:["Idea development","UX workflows","Build guidance"],phase:"Concept & implementation support"},
  {title:"Service Long Life",kind:"Maintenance records and reminders",summary:"A service-history tracker for vehicles, electronics, buildings and other maintained assets.",focus:["Product concept","User journeys","Technical design"],phase:"Concept & implementation support"},
  {title:"Study Abroad Consultancy",kind:"Education advisory platform",summary:"An advisory portal exploring student applications, document collection, course requests and service coordination.",focus:["Experience design","Process mapping","Integration guidance"],phase:"Concept & implementation support"},
  {title:"Mavericks Photography Sydney",kind:"Small-business digital presence",summary:"A proposed website and online portfolio for a photography business, combining service discovery, enquiry flows and SEO planning.",focus:["Discovery & proposal","Website concept","UX direction"],phase:"Product ideation & design"}
];
