export interface CapabilityItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  outcome: string;
  timeline: string;
  deliverables: string[];
  stack: string[];
  featured?: boolean;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: 'Software Engineering' | 'AI & Automation' | 'Academy & EdTech';
  location: string;
  duration: string;
  headlineMetric: string;
  metricContext: string;
  summary: string;
  challenge: string;
  architecture: string;
  deliverables: string[];
  visualType: 'commerce-portal' | 'workflow-engine' | 'learning-hub' | 'analytics-ledger';
  imageSrc?: string;
  imageAlt?: string;
}

export interface AcademyTrack {
  id: string;
  number: string;
  title: string;
  audience: string;
  duration: string;
  format: string;
  summary: string;
  modules: string[];
  capstone: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  organization: string;
  outcome: string;
}

export const HERO_METRICS = [
  {
    value: '18+',
    label: 'Production Systems Shipped',
    detail: 'Web platforms, internal portals & APIs',
  },
  {
    value: '420+',
    label: 'Engineers & Designers Trained',
    detail: 'Across structured cohorts since 2022',
  },
  {
    value: '99.9%',
    label: 'Client Platform Reliability',
    detail: 'Monitored cloud deployments & SLAs',
  },
  {
    value: '5 Tracks',
    label: 'Hands-On Academy Curricula',
    detail: 'Project-led instruction & code review',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'software-engineering',
    number: '01.',
    title: 'Custom Software & Web Platforms',
    summary:
      'Full-stack web applications, operational portals, customer dashboards, and resilient REST/GraphQL APIs engineered around your exact business rules.',
    outcome: 'Production-ready architecture with automated testing and clean documentation.',
    timeline: '6–14 weeks',
    deliverables: [
      'System architecture & database schema design',
      'Responsive web application & role-based admin portal',
      'Payment, identity & third-party API integrations',
      'CI/CD pipeline, cloud deployment & handover training',
    ],
    stack: ['TypeScript', 'React / Next.js', 'Node.js', 'PostgreSQL'],
    featured: true,
  },
  {
    id: 'ai-automation',
    number: '02.',
    title: 'Applied AI & Workflow Automation',
    summary:
      'Practical AI assistants, document parsing pipelines, and cross-tool automations that eliminate repetitive manual operations across sales, support, and finance.',
    outcome: 'Measurable reduction in manual processing hours without disrupting existing tools.',
    timeline: '3–8 weeks',
    deliverables: [
      'Workflow audit & automation opportunity blueprint',
      'Custom LLM/RAG document & support integrations',
      'Webhook orchestration across CRM, email & billing',
      'Human-in-the-loop review & audit logging',
    ],
    stack: ['Gemini API', 'Python / TypeScript', 'Webhooks', 'Vector Search'],
    featured: true,
  },
  {
    id: 'product-design',
    number: '03.',
    title: 'UI/UX & Design Systems',
    summary:
      'User research, information architecture, interactive prototypes, and reusable component libraries built for clarity and conversion.',
    outcome: 'Consistent product interfaces that reduce user onboarding friction.',
    timeline: '3–6 weeks',
    deliverables: [
      'User journey mapping & wireframes',
      'High-fidelity interactive Figma prototypes',
      'Accessible token & component library',
    ],
    stack: ['Figma', 'Design Tokens', 'WCAG AA', 'Prototyping'],
  },
  {
    id: 'brand-identity',
    number: '04.',
    title: 'Brand & Digital Identity',
    summary:
      'Cohesive visual systems, typography standards, pitch decks, and launch assets that give technical organizations unmistakable authority.',
    outcome: 'Unified brand execution across web, pitch materials, and product UI.',
    timeline: '2–5 weeks',
    deliverables: [
      'Brand identity guidelines & color/type system',
      'Executive pitch & investor presentation decks',
      'Social & product launch asset kit',
    ],
    stack: ['Brand Systems', 'Editorial Layout', 'Vector Craft'],
  },
  {
    id: 'growth-visibility',
    number: '05.',
    title: 'Technical SEO & Growth Systems',
    summary:
      'Search-engineered landing pages, structured analytics instrumentation, and lead-capture funnels built for qualified B2B pipeline.',
    outcome: 'Trackable acquisition channels tied directly to qualified inquiries.',
    timeline: '4–8 weeks',
    deliverables: [
      'Technical SEO & Core Web Vitals optimization',
      'Conversion-focused landing architecture',
      'Event analytics & CRM attribution setup',
    ],
    stack: ['Schema.org', 'Analytics', 'Conversion CRO'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'meridian-ops-portal',
    title: 'Multi-Branch Operations & Reconciliation Portal',
    client: 'Kora Logistics & Supply',
    category: 'Software Engineering',
    location: 'Uyo & Remote',
    duration: '12 Weeks',
    headlineMetric: '-64% Manual Reporting Time',
    metricContext: 'Across 14 regional dispatch hubs within 60 days of launch',
    summary:
      'Replaced fragmented spreadsheets with a unified role-based operations platform connecting dispatch tracking, vendor payouts, and daily financial reconciliation.',
    challenge:
      'Regional supervisors spent 12+ hours weekly consolidating CSV exports from payment gateways and dispatch logs, leading to delayed vendor settlements and billing discrepancies.',
    architecture:
      'Built a TypeScript and PostgreSQL web platform with automated webhook ingestion, idempotent ledger reconciliation, and instant exception flagging for finance leads.',
    deliverables: [
      'Role-based supervisor & finance web portal',
      'Automated payment webhook & ledger reconciliation engine',
      'Audit-ready CSV/PDF reporting suite',
    ],
    visualType: 'analytics-ledger',
    imageSrc: '/src/assets/images/case_operations_team_1796041077056.jpg',
    imageAlt: 'Operations lead and technical engineer reviewing supply chain analytics on a laptop',
  },
  {
    id: 'verve-support-triage',
    title: 'Document Intelligence & Client Intake Automation',
    client: 'Crestline Advisory Group',
    category: 'AI & Automation',
    location: 'Imo State & Remote',
    duration: '6 Weeks',
    headlineMetric: '4.5x Faster Client Onboarding',
    metricContext: 'Cut intake review turnaround from 3 days to under 4 hours',
    summary:
      'Engineered an automated intake and document verification workflow that extracts structured client records, validates compliance fields, and routes approvals to advisors.',
    challenge:
      'Advisors manually reviewed hundreds of PDF submissions per month, copying figures into CRM records and chasing missing documentation over email.',
    architecture:
      'Implemented a secure server-side extraction pipeline using structured schema validation, human-in-the-loop verification queues, and automated status notifications.',
    deliverables: [
      'Structured document extraction & validation service',
      'Advisor review queue with one-click CRM sync',
      'Automated missing-item follow-up sequences',
    ],
    visualType: 'workflow-engine',
    imageSrc: '/src/assets/images/case_advisory_workflow_1796041076899.jpg',
    imageAlt: 'Business consultants reviewing automated client onboarding workflows on tablet and laptop',
  },
  {
    id: 'heartcode-cohort-lms',
    title: 'Cohort Learning & Code Assessment Workspace',
    client: 'Heartcode Academy',
    category: 'Academy & EdTech',
    location: 'Eket, Uyo & Hybrid',
    duration: '10 Weeks',
    headlineMetric: '89% Cohort Completion Rate',
    metricContext: 'Across 420+ enrolled students in web and Python pathways',
    summary:
      'Designed and built an internal learning workspace where students submit weekly builds, receive structured mentor feedback, and publish verified portfolio projects.',
    challenge:
      'Off-the-shelf video platforms encouraged passive watching rather than active building, making it difficult for mentors to track individual code quality and blockers.',
    architecture:
      'Created a project-first curriculum portal with milestone tracking, inline rubric reviews by instructors, and automated cohort progress digests.',
    deliverables: [
      'Student milestone & project submission workspace',
      'Mentor code-review & rubric grading dashboard',
      'Public graduate portfolio showcase directory',
    ],
    visualType: 'learning-hub',
    imageSrc: '/src/assets/images/case_academy_learners_1796041077897.jpg',
    imageAlt: 'Young developers presenting a web application during a live demo day',
  },
  {
    id: 'solis-merchant-suite',
    title: 'B2B Wholesale Ordering & Inventory Storefront',
    client: 'Solis Distribution',
    category: 'Software Engineering',
    location: 'Eket & Remote',
    duration: '9 Weeks',
    headlineMetric: '+118% Repeat Wholesale Orders',
    metricContext: 'In first two quarters after replacing WhatsApp PDF catalogs',
    summary:
      'Delivered a fast B2B ordering portal with tiered merchant pricing, live warehouse stock visibility, and instant invoice generation.',
    challenge:
      'Retail partners had to message sales reps to check stock availability and wait hours for manual pro-forma invoices, slowing down restock cycles.',
    architecture:
      'Engineered a responsive storefront backed by real-time stock reservation, customer-specific price books, and automated PDF invoice dispatch.',
    deliverables: [
      'Authenticated B2B wholesale ordering portal',
      'Tiered pricing & credit limit rules engine',
      'Automated invoice generation & order tracking',
    ],
    visualType: 'commerce-portal',
  },
];

export const ACADEMY_TRACKS: AcademyTrack[] = [
  {
    id: 'web-engineering',
    number: '01.',
    title: 'Full-Stack Web Engineering',
    audience: 'Beginners & junior builders aiming for production readiness',
    duration: '14 Weeks',
    format: 'Hybrid Cohort (Eket, Uyo, Imo State & Live Remote)',
    summary:
      'Master semantic HTML, modern CSS architecture, TypeScript, React, backend APIs, and relational databases by shipping three deployed applications.',
    modules: [
      'Web Foundations, Responsive Systems & Accessibility',
      'TypeScript Fundamentals & State Architecture',
      'React Component Engineering & Frontend Testing',
      'Node.js APIs, PostgreSQL Modeling & Cloud Deployment',
    ],
    capstone: 'Deploy a full-stack multi-user web platform with authentication, database persistence, and live CI/CD.',
  },
  {
    id: 'python-systems',
    number: '02.',
    title: 'Python, Logic & Applied AI',
    audience: 'Aspiring software & automation engineers',
    duration: '12 Weeks',
    format: 'Cohort & Corporate Upskilling',
    summary:
      'Build strong algorithmic thinking, clean Python engineering habits, API scripting, and practical AI integration patterns.',
    modules: [
      'Structured Problem Solving & Data Structures',
      'Object-Oriented Python & Automated Testing',
      'REST APIs, Web Scraping & Task Automation',
      'Applied LLM Workflows & Structured Data Pipelines',
    ],
    capstone: 'Build an automated data & AI workflow service with clean CLI and API interfaces.',
  },
  {
    id: 'product-design',
    number: '03.',
    title: 'UI/UX & Design Systems',
    audience: 'Visual thinkers transitioning into digital product design',
    duration: '10 Weeks',
    format: 'Studio Workshop & Portfolio Review',
    summary:
      'Learn user research, information architecture, typography, Figma component systems, and developer handoff standards.',
    modules: [
      'User Discovery, Flows & Wireframing',
      'Visual Hierarchy, Grid Systems & Typography',
      'Interactive Prototyping & Design Tokens in Figma',
      'Usability Testing & Engineering Handoff',
    ],
    capstone: 'Design a complete multi-screen SaaS or mobile product backed by a documented component library.',
  },
  {
    id: 'data-analytics',
    number: '04.',
    title: 'Data & Digital Operations',
    audience: 'Analysts, operators, and business teams',
    duration: '8 Weeks',
    format: 'Weekend Intensive or Team Training',
    summary:
      'Turn raw operational records into clear executive decisions using SQL, structured spreadsheets, Python notebooks, and BI dashboards.',
    modules: [
      'Data Hygiene & Advanced Spreadsheet Modeling',
      'SQL Querying & Relational Reporting',
      'Exploratory Analysis & KPI Design',
      'Executive Dashboards & Decision Storytelling',
    ],
    capstone: 'Deliver an interactive operational intelligence dashboard from raw multi-table business datasets.',
  },
  {
    id: 'digital-foundations',
    number: '05.',
    title: 'Digital Foundations & Productivity',
    audience: 'Students, career starters & non-technical staff',
    duration: '6 Weeks',
    format: 'In-Person Guided Lab',
    summary:
      'Gain confident fluency in cloud collaboration suites, digital security hygiene, structured documentation, and modern workplace tools.',
    modules: [
      'Operating Systems, Cloud Storage & Collaboration',
      'Professional Documentation & Presentation Craft',
      'Cyber Hygiene, Passwords & Safe Online Practice',
      'Practical AI Literacy for Everyday Work',
    ],
    capstone: 'Complete a real-world digital workplace simulation with collaborative documents and trackers.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Before working with Heartcode, our branch supervisors spent every Friday reconciling spreadsheets by hand. Heartcode mapped our actual settlement workflow and shipped an internal portal that cut reporting time by more than half.',
    name: 'Tunde Adeyemi',
    role: 'Head of Operations',
    organization: 'Kora Logistics & Supply',
    outcome: '-64% weekly reconciliation overhead',
  },
  {
    quote:
      'Our engineering interns used to struggle bridging tutorial syntax with real production tickets. After Heartcode ran a custom 8-week React and API bootcamp for our junior cohort, every participant shipped clean pull requests in week one.',
    name: 'Ekaette Bassey',
    role: 'Engineering Manager',
    organization: 'Paystack-Ecosystem Partner Team',
    outcome: '100% cohort onboarding to live product teams',
  },
];
