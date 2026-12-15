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
  category: "Enterprise" | "Independent";
  summary: string;
  description: string;
  contribution: string[];
  stack: string[];
  accent: "blue" | "violet" | "teal" | "amber";
  mark: string;
};

export const projects: Project[] = [
  {
    id:"fintalk",number:"01",title:"FinTalk",kind:"AI-powered financial Q&A",category:"Enterprise",
    summary:"An intuitive conversational interface for navigating complex financial questions with AI.",
    description:"Built a React and TypeScript experience that brings service-specific financial intelligence into a cohesive chat interface. The work spans conversation history, contextual prompts, response rendering, feedback and document export.",
    contribution:["Designed and developed frontend conversation workflows and reusable chat components.","Integrated AWS AppSync GraphQL services and service-specific response handling.","Created admin configuration interfaces and PDF/DOCX export experiences."],
    stack:["React","TypeScript","GraphQL","AWS AppSync","AWS CDK"],accent:"violet",mark:"✳"
  },
  {
    id:"aida",number:"02",title:"AIDA",kind:"Financial anomaly intelligence",category:"Enterprise",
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
    id:"fpaone",number:"04",title:"FPAOne AI Hub",kind:"Enterprise AI platform interfaces",category:"Enterprise",
    summary:"Connected experiences across internal financial AI tools in a unified interface.",
    description:"Developed platform UI capabilities for managing service connections and embedding independent applications inside a host experience.",
    contribution:["Built configuration interfaces for service and MCP endpoint connections.","Developed micro-frontend host integrations and reusable controls.","Collaborated on platform integration and deployment readiness."],
    stack:["React","TypeScript","Module Federation","AWS"],accent:"amber",mark:"⌘"
  }
];

export const experience = [
  {company:"Amazon · Global Financial Technology",role:"Software Engineer",period:"2026 — Present",description:"Building enterprise financial technology experiences across AI-assisted workflows, anomaly investigation and configurable platforms.",points:["End-to-end frontend engineering","Micro-frontend architecture and API integrations","Cloud-connected applications"]},
  {company:"Veltris · Care.com",role:"Associate Technical Lead",period:"2024 — 2026",description:"Supported and improved production applications with engineering, operational triage and cross-functional delivery.",points:["Production issue investigation","Release and delivery coordination","React and Node.js application development"]}
];

export const skillGroups = [
  {title:"Frontend engineering",items:["React","Next.js","TypeScript","JavaScript","HTML & CSS","Responsive design"]},
  {title:"Architecture & APIs",items:["Micro-frontends","Module Federation","Node.js","REST APIs","GraphQL","AWS AppSync"]},
  {title:"Cloud & tooling",items:["AWS","CDK","S3","CloudFront","CI/CD","Git"]},
  {title:"AI & exploration",items:["LLM interfaces","Python","Workflow automation","OCR","Prompt engineering"]}
];
