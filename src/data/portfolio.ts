export type TechId =
  | 'react'
  | 'nextjs'
  | 'typescript'
  | 'javascript'
  | 'redux'
  | 'rtk'
  | 'tailwind'
  | 'shadcn'
  | 'html'
  | 'css'
  | 'nodejs'
  | 'express'
  | 'rest'
  | 'jwt'
  | 'springboot'
  | 'java'
  | 'python'
  | 'mysql'
  | 'postgresql'
  | 'mongodb'
  | 'sql'
  | 'views'
  | 'prisma'
  | 'socketio'
  | 'rabbitmq'
  | 'grpc'
  | 'docker'
  | 'claude'
  | 'git'
  | 'github'
  | 'postman'
  | 'vscode'
  | 'intellij'
  | 'ftp'
  | 'hostinger';

export interface SkillCategory {
  id: 'frontend' | 'backend' | 'database' | 'languages' | 'ai' | 'tools' | 'concepts';
  title: string;
  subtitle: string;
  items: { name: string; tech?: TechId; badge?: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  progression?: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ArchitectureNode {
  id: string;
  layer: 'Client' | 'State' | 'API' | 'Security' | 'Database' | 'Queue';
  title: string;
  tech: string;
  description: string;
  details: string[];
}

export interface ProjectItem {
  id:
    | 'tender-management'
    | 'plant-dashboard'
    | 'book-talk'
    | 'tasktrack'
    | 'expense-tracker-poc'
    | 'grpc-microservices'
    | 'easy-picker';
  title: string;
  tagline: string;
  category: 'Enterprise' | 'MERN' | 'Python' | 'Microservices' | 'Spring Boot';
  previewType: 'kanban' | 'python-poc' | 'grpc' | 'ecommerce' | 'tender' | 'marketplace' | 'analytics';
  previewImage?: string;
  description: string;
  problem: string;
  role: string;
  stack: string[];
  githubUrl?: string;
  githubAccount?: string;
  visibility?: 'public' | 'private';
  liveUrl?: string;
  highlights: string[];
  architecture: ArchitectureNode[];
  sampleEndpoints: { method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'RPC'; path: string; note: string }[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  period: string;
  score: string;
  scoreLabel: string;
  primary?: boolean;
}

export const SITE_CONFIG = {
  name: 'Jigar Patel',
  shortLogo: 'JP',
  role: 'Full Stack Developer',
  roleSubtitle: 'React · Next.js · Node.js · Python · PostgreSQL · MySQL',
  availability: 'Open to Full Stack / MERN Roles',
  location: 'India (IST · UTC+5:30)',
  currentCompany: 'DEV Information Technology',
  currentRole: 'Software Developer',
  experienceSpan: 'Jul 2025 – Present',
  email: 'ptljig0484@gmail.com',
  phoneDisplay: '+91 88666 69095',
  phoneHref: '+918866669095',
  githubUrl: 'https://github.com/jigarpatel1507',
  githubUsername: 'jigarpatel1507',
  secondaryGithubUrl: 'https://github.com/jigardevit1009',
  secondaryGithubUsername: 'jigardevit1009',
  linkedinUrl: 'https://www.linkedin.com/in/patel-jigar-a98809222',
  resumeUrl: 'https://drive.google.com/file/d/1hMv_bE-KQES1y1P8JWHJ1dPRjBx_DFqm/view?usp=sharing',
  resumeEmbedUrl: 'https://drive.google.com/file/d/1hMv_bE-KQES1y1P8JWHJ1dPRjBx_DFqm/preview',
  formspreeEndpoint: 'https://formspree.io/f/mvgpzvjg',
  siteUrl: 'https://jigarpatel1507.github.io/PortFolio/',
  heroSummary:
    'I build complete, reliable web applications from start to finish — the screens users interact with, the backend logic that powers them, and the databases that keep everything accurate. Currently a Full-Time Software Developer at DEV Information Technology (promoted from intern).',
  aboutLead:
    'I am a Full Stack Software Developer at DEV Information Technology, where I grew from an intern into a full-time team member. In simple terms, I help businesses turn ideas and manual workflows into fast, easy-to-use web applications — handling the user interface, backend APIs, user permissions, and databases end to end. I also use Claude (Anthropic) day-to-day to prototype faster, catch bugs early, and keep code well-documented.',
  aboutPoints: [
    'Build complete web apps — from responsive screens to backend APIs and databases',
    'Automate real business workflows like approvals, reporting, and online marketplaces',
    'Keep data accurate and secure with user logins, roles, and well-structured SQL databases',
    'Deliver faster and cleaner using Agile teamwork and Claude (Anthropic) AI workflows',
  ],
} as const;

export const HERO_CORE_STACK: { name: string; tech: TechId }[] = [
  { name: 'React.js', tech: 'react' },
  { name: 'Next.js', tech: 'nextjs' },
  { name: 'TypeScript', tech: 'typescript' },
  { name: 'Node.js', tech: 'nodejs' },
  { name: 'Python', tech: 'python' },
  { name: 'PostgreSQL', tech: 'postgresql' },
  { name: 'MySQL', tech: 'mysql' },
  { name: 'Claude AI', tech: 'claude' },
];

export const ENGINEERING_PRINCIPLES = [
  {
    title: 'Clean, Easy-to-Use UIs',
    description: 'Fast, mobile-friendly screens built with React, Next.js, and Tailwind CSS that users enjoy using.',
  },
  {
    title: 'Reliable Backend Systems',
    description: 'Secure APIs, live updates, and background jobs that keep business apps running smoothly without delays.',
  },
  {
    title: 'Accurate Data & Reports',
    description: 'Well-organized MySQL, PostgreSQL, and MongoDB databases with SQL views for trustworthy daily reporting.',
  },
  {
    title: 'Faster Delivery with AI',
    description: 'Using Claude (Anthropic) thoughtfully to solve bugs faster, improve code quality, and write clear docs.',
  },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    subtitle: 'Modern component architectures & hybrid state management',
    items: [
      { name: 'React.js', tech: 'react' },
      { name: 'Next.js', tech: 'nextjs' },
      { name: 'Redux Toolkit', tech: 'redux' },
      { name: 'RTK Query', tech: 'rtk' },
      { name: 'Tailwind CSS', tech: 'tailwind' },
      { name: 'shadcn/ui', tech: 'shadcn' },
      { name: 'HTML5', tech: 'html' },
      { name: 'CSS3', tech: 'css' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend, APIs & Messaging',
    subtitle: 'REST, real-time WebSockets, queues & microservices',
    items: [
      { name: 'Node.js', tech: 'nodejs' },
      { name: 'Express.js', tech: 'express' },
      { name: 'REST APIs', tech: 'rest' },
      { name: 'JWT & RBAC Auth', tech: 'jwt' },
      { name: 'Spring Boot', tech: 'springboot' },
      { name: 'Socket.io (WebSockets)', tech: 'socketio' },
      { name: 'RabbitMQ (AMQP)', tech: 'rabbitmq' },
      { name: 'gRPC & Protobuf', tech: 'grpc' },
    ],
  },
  {
    id: 'database',
    title: 'Databases & SQL Design',
    subtitle: 'Relational modeling, views, ORM & NoSQL documents',
    items: [
      { name: 'MySQL', tech: 'mysql', badge: 'Primary' },
      { name: 'PostgreSQL', tech: 'postgresql', badge: 'Hands-on' },
      { name: 'SQL Views', tech: 'views' },
      { name: 'Stored Procedures & Triggers', tech: 'sql' },
      { name: 'Prisma ORM', tech: 'prisma' },
      { name: 'MongoDB', tech: 'mongodb' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core languages across web, systems, scripts & data',
    items: [
      { name: 'JavaScript (ES6+)', tech: 'javascript' },
      { name: 'TypeScript', tech: 'typescript' },
      { name: 'Python', tech: 'python' },
      { name: 'SQL', tech: 'sql' },
      { name: 'Java', tech: 'java' },
    ],
  },
  {
    id: 'ai',
    title: 'AI-Assisted Development',
    subtitle: 'Modern AI-augmented software engineering workflows',
    items: [
      { name: 'Claude (Anthropic)', tech: 'claude', badge: 'Daily' },
      { name: 'Prompt & Context Engineering', tech: 'claude' },
      { name: 'AI-Assisted Architecture & Docs' },
      { name: 'Code Review & Refactoring Workflows' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools, DevOps & Hosting',
    subtitle: 'Version control, CI/CD, API testing & deployments',
    items: [
      { name: 'Git', tech: 'git' },
      { name: 'GitHub & Actions CI/CD', tech: 'github' },
      { name: 'Postman', tech: 'postman' },
      { name: 'Docker (Basics)', tech: 'docker' },
      { name: 'VS Code', tech: 'vscode' },
      { name: 'IntelliJ IDEA', tech: 'intellij' },
      { name: 'Hostinger', tech: 'hostinger' },
      { name: 'FTP', tech: 'ftp' },
    ],
  },
  {
    id: 'concepts',
    title: 'Architecture & Workflow',
    subtitle: 'Engineering principles for maintainable systems',
    items: [
      { name: 'Component Architecture' },
      { name: 'MVC & Layered Services' },
      { name: 'Database Views & Normalization' },
      { name: 'Microservices & Event Queues' },
      { name: 'Agile / Scrum' },
      { name: 'Data Structures & Algorithms' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'dev-it',
    role: 'Software Developer',
    company: 'DEV Information Technology',
    period: 'Jul 2025 – Present',
    type: 'Full-Time',
    progression: 'Intern → Full-Time',
    location: 'On-site / Hybrid',
    summary:
      'Building production web applications from frontend screens to backend APIs and databases — promoted from Intern to Full-Time Software Developer.',
    highlights: [
      'Build complete web features end to end using React.js, Next.js, Node.js, and Express.js for real business workflows.',
      'Create clean, mobile-responsive interfaces with Tailwind CSS and shadcn/ui so teams can work faster on any device.',
      'Connect frontend screens to backend APIs smoothly with Redux Toolkit, RTK Query, and Axios for fast, reliable data updates.',
      'Set up secure user logins and role-based permissions so each employee only sees and changes what they are allowed to.',
      'Design and optimize MySQL and PostgreSQL databases — including SQL views, stored procedures, and triggers — plus MongoDB.',
      'Use Claude (Anthropic) daily to speed up feature development, fix tricky bugs, and maintain clear code documentation.',
      'Deploy live updates to production servers using Hostinger and FTP with careful verification.',
    ],
    stack: [
      'React.js',
      'Next.js',
      'Node.js',
      'Express.js',
      'Redux Toolkit',
      'RTK Query',
      'Tailwind CSS',
      'shadcn/ui',
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Claude AI',
    ],
  },
  {
    id: 'maxgen',
    role: 'Software Developer Intern',
    company: 'Maxgen Technologies Pvt. Ltd.',
    period: 'Jan 2025 – Apr 2025',
    type: 'Internship',
    location: 'India',
    summary:
      'Developed backend APIs in Java (Spring Boot) and connected them to React.js screens while working in an Agile software team.',
    highlights: [
      'Built backend APIs with Spring Boot to manage application data cleanly and reliably.',
      'Connected MySQL databases using Spring Data JPA to handle saving, updating, and searching records.',
      'Added secure login and user permission checks using JWT authentication.',
      'Built interactive React.js screens connected directly to live backend APIs.',
      'Tested and verified every API thoroughly using Postman before delivery.',
      'Worked closely with mentors and teammates in daily stand-ups, sprints, and code reviews.',
    ],
    stack: ['Spring Boot', 'Java', 'React.js', 'MySQL', 'Spring Data JPA', 'JWT', 'Postman', 'MVC'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tender-management',
    title: 'Tender Management System',
    tagline: 'Business Workflow App · Approvals, Roles & History Tracking',
    category: 'Enterprise',
    previewType: 'tender',
    visibility: 'private',
    description:
      'A multi-company platform that manages the entire tender journey — from shortlisting and team tasks to step-by-step approvals (Executive → HOD → Manager → Final Approval), final Win/Loss decisions, and a complete history of every action.',
    problem:
      'Teams handling business tenders over email and spreadsheets lose track of deadlines, approvals, and past decisions. This system puts the full process, permissions, and history in one clear place.',
    role: 'Full Stack Developer — built multi-company setup, dynamic role permissions, approval steps, history tracking, and user screens.',
    stack: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'Redux Toolkit', 'RTK Query', 'MySQL', 'JWT & RBAC', 'Tailwind CSS'],
    highlights: [
      'Supports multiple companies securely on one platform, keeping each company’s tenders and users separate.',
      'Manages the complete tender process: Shortlisted → Assigned Tasks → Multi-Level Approvals → Final Win or Loss.',
      'Flexible role-based permissions ensure only the right people (Executive, HOD, Manager, Final Approver) can approve each step.',
      'Keeps a full record of Tender History and Task History — showing who did what, when, and every status change.',
      'Gives managers clear visibility into pending approvals and overall tender outcomes.',
    ],
    sampleEndpoints: [
      { method: 'GET', path: '/api/tenders?stage=shortlisted', note: 'Tenant-scoped tender list' },
      { method: 'POST', path: '/api/tenders/:id/tasks', note: 'Assign execution tasks per tender' },
      { method: 'POST', path: '/api/tenders/:id/approvals', note: 'Role-gated Exec → HOD → Manager step' },
      { method: 'PATCH', path: '/api/tenders/:id/outcome', note: 'Final approval & Win / Loss status' },
      { method: 'GET', path: '/api/tenders/:id/history', note: 'Full tender & task audit timeline' },
    ],
    architecture: [
      {
        id: 'tm-ui',
        layer: 'Client',
        title: 'Tenant-Aware Workflow UI',
        tech: 'React / Next.js · Tailwind · shadcn/ui',
        description: 'Role-adaptive dashboards showing shortlisted tenders, task checklists, pending approvals, and history timelines.',
        details: ['Conditional action controls per dynamic role', 'Status progression tracker (Shortlist → Win/Loss)', 'Filterable tender & task history views'],
      },
      {
        id: 'tm-state',
        layer: 'State',
        title: 'Redux Toolkit & RTK Query',
        tech: 'Redux Toolkit · RTK Query',
        description: 'Synchronizes tenant context, permission claims, cached tender lists, and optimistic approval mutations.',
        details: ['Automatic cache invalidation on stage change', 'Centralized user & role permission store', 'Clean loading & validation states'],
      },
      {
        id: 'tm-api',
        layer: 'API',
        title: 'Workflow & Approval Engine',
        tech: 'Node.js · Express REST APIs',
        description: 'Enforces stage transitions, task assignment rules, approval sequencing, and immutable history logging.',
        details: ['Multi-step Exec → HOD → Manager → Final flow', 'Prevents out-of-order or unauthorized approvals', 'Records complete action snapshots for audit'],
      },
      {
        id: 'tm-sec',
        layer: 'Security',
        title: 'Multi-Tenant RBAC & JWT',
        tech: 'JWT · Dynamic Permissions',
        description: 'Enforces strict tenant isolation and dynamic permission matrices on every API endpoint and action.',
        details: ['Tenant-scoped query guards', 'Dynamic role & permission verification', 'Protected approval & outcome endpoints'],
      },
      {
        id: 'tm-db',
        layer: 'Database',
        title: 'Relational Audit Schema',
        tech: 'MySQL · Views & Triggers',
        description: 'Normalized relational tables storing tenants, dynamic roles, tenders, tasks, approvals, and full history logs.',
        details: ['Tenant-keyed relational integrity', 'Append-only tender & task history records', 'Optimized reporting views for status summaries'],
      },
    ],
  },
  {
    id: 'plant-dashboard',
    title: 'Plant Operations & Reporting Dashboard',
    tagline: 'Daily Business Reports · Profit Margins, Sales & Output',
    category: 'Enterprise',
    previewType: 'analytics',
    visibility: 'private',
    description:
      'A daily management dashboard that brings all key plant numbers into one simple screen — helping managers track gross margins, daily sales, production output, and product performance without manual spreadsheets.',
    problem:
      'Preparing daily plant reports from separate spreadsheets took too much time and slowed down decisions. This dashboard turns raw data into clear, ready-to-read daily reports.',
    role: 'Full Stack Developer — built report dashboards, backend data summaries, SQL views, and date/product filters.',
    stack: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MySQL', 'SQL Views', 'Tailwind CSS', 'RTK Query'],
    highlights: [
      'Combines daily reports for Gross Margins, Sales, Production, and product-wise results in one place.',
      'Uses structured SQL Views so every report shows accurate, consistent calculations automatically.',
      'Simple filters by date and product make it easy for managers to spot trends and issues quickly.',
      'Works smoothly on both desktop and tablet screens for quick daily reviews.',
    ],
    sampleEndpoints: [
      { method: 'GET', path: '/api/reports/daily?date=...', note: 'Consolidated daily plant snapshot' },
      { method: 'GET', path: '/api/reports/margins', note: 'Gross margin breakdown by product' },
      { method: 'GET', path: '/api/reports/sales', note: 'Daily & cumulative sales summary' },
      { method: 'GET', path: '/api/reports/production', note: 'Output & product performance metrics' },
    ],
    architecture: [
      {
        id: 'pd-ui',
        layer: 'Client',
        title: 'Executive KPI Dashboard',
        tech: 'React / Next.js · Tailwind CSS',
        description: 'High-clarity reporting views designed for rapid daily review of margins, sales, and plant output.',
        details: ['Scannable KPI summary cards', 'Product-wise & date-range drilldowns', 'Responsive tablet & desktop layout'],
      },
      {
        id: 'pd-state',
        layer: 'State',
        title: 'Cached Report Queries',
        tech: 'RTK Query / Redux Toolkit',
        description: 'Manages active filter state, date windows, and cached report payloads without redundant requests.',
        details: ['Instant switching across report tabs', 'Structured loading & empty states', 'Consistent metric formatting'],
      },
      {
        id: 'pd-api',
        layer: 'API',
        title: 'Reporting Aggregation API',
        tech: 'Node.js · Express.js',
        description: 'Serves parameterized daily plant report endpoints computing margins, sales totals, and product breakdowns.',
        details: ['Date & category query filters', 'Clean JSON contracts for KPI widgets', 'Secured behind authenticated routes'],
      },
      {
        id: 'pd-db',
        layer: 'Database',
        title: 'SQL Views & Rollup Queries',
        tech: 'MySQL / PostgreSQL · SQL Views',
        description: 'Structured reporting views pre-joining sales, cost, and production data for reliable daily KPI calculation.',
        details: ['Consistent gross margin calculations via views', 'Indexed date & product columns', 'Maintainable stored reporting logic'],
      },
    ],
  },
  {
    id: 'book-talk',
    title: 'Book Talk',
    tagline: 'Local B2B Marketplace · Buy & Sell Books and Bundles',
    category: 'Enterprise',
    previewType: 'marketplace',
    visibility: 'private',
    description:
      'A local B2B marketplace where businesses and readers can easily buy and sell both single books and bulk book bundles within their area — simplifying local discovery, listings, and inquiries.',
    problem:
      'Local book sellers and buyers needed a simple way to trade single books and bulk bundles nearby without dealing with disorganized listings or long-distance shipping.',
    role: 'Full Stack Developer — built book and bundle listings, local area search, backend APIs, and database tables.',
    stack: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MySQL', 'Redux Toolkit', 'JWT & RBAC', 'Tailwind CSS'],
    highlights: [
      'Allows users to buy and sell both individual books and multi-book bundles in one marketplace.',
      'Local-area filtering helps buyers quickly discover nearby sellers and available bulk deals.',
      'Secure buyer and seller accounts to post, edit, and manage listings and purchase inquiries.',
      'Clean, mobile-friendly catalog cards make comparing prices and bundle contents effortless.',
    ],
    sampleEndpoints: [
      { method: 'GET', path: '/api/listings?area=...&type=bundle', note: 'Local single books & bundles' },
      { method: 'POST', path: '/api/listings', note: 'Create single book or bundle listing' },
      { method: 'GET', path: '/api/bundles/:id', note: 'Bundle contents & B2B pricing' },
      { method: 'POST', path: '/api/orders/inquiry', note: 'Buyer-to-seller local purchase flow' },
    ],
    architecture: [
      {
        id: 'bt-ui',
        layer: 'Client',
        title: 'B2B Catalog & Bundle UI',
        tech: 'React / Next.js · Tailwind CSS',
        description: 'Intuitive marketplace views for browsing local books, comparing bundle contents, and posting new inventory.',
        details: ['Single book vs. bundle listing modes', 'Local-area search & category filters', 'Seller inventory management panel'],
      },
      {
        id: 'bt-state',
        layer: 'State',
        title: 'Catalog & Cart State',
        tech: 'Redux Toolkit',
        description: 'Synchronizes active area filters, selected bundles, inquiry/cart items, and authenticated user state.',
        details: ['Smooth filter transitions', 'Consistent seller/buyer session handling', 'Responsive state updates'],
      },
      {
        id: 'bt-api',
        layer: 'API',
        title: 'Marketplace REST Services',
        tech: 'Node.js · Express.js',
        description: 'Handles listing creation, bundle grouping, area-based filtering, and B2B purchase/inquiry workflows.',
        details: ['Separate handling for singles & bundles', 'Authenticated seller CRUD endpoints', 'Validated listing & pricing inputs'],
      },
      {
        id: 'bt-db',
        layer: 'Database',
        title: 'Catalog & Bundle Schema',
        tech: 'MySQL',
        description: 'Relational data model linking businesses, local areas, books, bundle mappings, and buy/sell records.',
        details: ['Many-to-many bundle-to-book mapping', 'Area-indexed listing lookups', 'Clean order & inquiry tracking'],
      },
    ],
  },
  {
    id: 'tasktrack',
    title: 'TaskTrack',
    tagline: 'Team Task & Employee App · Live Updates & Export Reports (Live Demo)',
    category: 'MERN',
    previewType: 'kanban',
    description:
      'A live, full-stack web app for managing employees and team tasks. Changes appear instantly across screens without refreshing, and large CSV reports are generated in the background so the app stays fast.',
    problem:
      'Shared team dashboards often require constant page refreshes and freeze when downloading large reports. TaskTrack updates live and handles heavy exports smoothly in the background.',
    role: 'Full Stack Developer — built the frontend dashboard, backend APIs, live updates, background report jobs, and automated deployment.',
    stack: ['React 19', 'TypeScript', 'Redux Toolkit', 'RTK Query', 'Node.js', 'Express.js', 'Prisma', 'PostgreSQL', 'RabbitMQ', 'Socket.io', 'Tailwind CSS'],
    githubUrl: 'https://github.com/jigardevit1009/react-demo',
    githubAccount: 'jigardevit1009',
    liveUrl: 'https://react-demo-red-ten.vercel.app',
    highlights: [
      'Bidirectional real-time sync via Socket.io streaming task:created and task:updated events across connected clients.',
      'Async RabbitMQ (AMQP) worker offloading heavy CSV report generation — returning 202 Accepted in < 10ms.',
      'Hybrid state architecture: RTK Query for cached server state + React Context for Theme & singleton WebSocket.',
      'Custom useDebounce (400ms) search optimization cutting unnecessary API traffic significantly, plus server-side pagination.',
      'Automated GitHub Actions CI pipeline running strict TypeScript checks, Prisma generation & Vite builds (Vercel + Render).',
    ],
    sampleEndpoints: [
      { method: 'POST', path: '/api/auth/login', note: 'JWT auth with bcrypt hashing' },
      { method: 'GET', path: '/api/employees', note: 'Paginated & debounced search' },
      { method: 'GET', path: '/api/tasks', note: 'Filtered tasks with assignee' },
      { method: 'POST', path: '/api/reports/export', note: 'Queues RabbitMQ job (202 Accepted)' },
      { method: 'GET', path: '/api/reports/download/:jobId', note: 'Streams generated CSV export' },
    ],
    architecture: [
      {
        id: 'tt-client',
        layer: 'Client',
        title: 'React 19 + TypeScript UI',
        tech: 'React 19 · Tailwind v4 · Vite',
        description: 'Responsive enterprise dashboard with role-guarded routes, debounced search, pagination & theme switching.',
        details: ['Hosted on Vercel with SPA rewrites', '400ms custom useDebounce search hook', 'Persistent Dark / Light theme via Context API'],
      },
      {
        id: 'tt-state',
        layer: 'State',
        title: 'RTK Query + Socket Context',
        tech: 'Redux Toolkit · Socket.io Client',
        description: 'Automatic cache invalidation for Tasks/Employees alongside live WebSocket toast notifications.',
        details: ['Tag-based RTK Query cache refetching', 'Redux authSlice synced with localStorage', 'Singleton WebSocket connection hook'],
      },
      {
        id: 'tt-api',
        layer: 'API',
        title: 'Express + Socket.io Server',
        tech: 'Node.js · Express · TypeScript',
        description: 'Layered REST controllers integrated with Socket.io HTTP server and AMQP producer services.',
        details: ['JWT middleware & role checks', 'Emits live task mutation events', 'Deployed on Render with automated CI'],
      },
      {
        id: 'tt-queue',
        layer: 'Queue',
        title: 'RabbitMQ Async Worker',
        tech: 'RabbitMQ · amqplib · CloudAMQP',
        description: 'Background consumer generating RFC-4180 CSV reports off the request thread to prevent timeouts.',
        details: ['Durable queue: productivity_report_queue', 'Immediate 202 Accepted job response', 'Emits report:ready WebSocket alert'],
      },
      {
        id: 'tt-db',
        layer: 'Database',
        title: 'PostgreSQL via Prisma ORM',
        tech: 'PostgreSQL (Supabase) · Prisma',
        description: 'Type-safe relational persistence for users, employees, and tasks with clean seed scripts.',
        details: ['Type-safe Prisma Client queries', 'Relational foreign keys & status filters', 'Database-backed authentication'],
      },
    ],
  },
  {
    id: 'expense-tracker-poc',
    title: 'Expense & Finance System',
    tagline: 'Core Python Backend + PostgreSQL (Built Without a Framework)',
    category: 'Python',
    previewType: 'python-poc',
    description:
      'A personal finance backend built from scratch using plain Python and PostgreSQL — showing strong core fundamentals in routing, database connections, validation, error handling, and clean code structure without relying on heavy frameworks.',
    problem:
      'Most developers only know frameworks. Building the request router, validation, and PostgreSQL layer from scratch proves deep understanding of how web backends actually work under the hood.',
    role: 'Backend Developer — built the core Python server, database connection handling, business logic, and project documentation.',
    stack: ['Python', 'PostgreSQL', 'psycopg', 'http.server', 'SQL', 'Connection Pool', 'Unit Tests'],
    githubUrl: 'https://github.com/jigardevit1009/expense-tracker-poc',
    githubAccount: 'jigardevit1009',
    highlights: [
      'Built a custom mini web framework inside app/core (request, response, router, handler) using only Python stdlib http.server.',
      'Clean layered architecture separating routes, controllers, services, models, validators, custom exceptions & utilities.',
      'Direct PostgreSQL integration via psycopg with connection pooling, explicit transactions & SQL repository layer.',
      'Includes dedicated logging, pagination, date helpers, decorators, unit/integration test structure, ERD & API docs.',
      'Built with structured engineering documentation and AI-assisted design workflows using Claude (Anthropic).',
    ],
    sampleEndpoints: [
      { method: 'GET', path: 'app/core/router.py', note: 'Custom HTTP route dispatcher' },
      { method: 'POST', path: 'app/controllers/*', note: 'Request parsing & JSON responses' },
      { method: 'GET', path: 'app/services/*', note: 'Domain & business rule layer' },
      { method: 'PUT', path: 'app/database/*', note: 'Pooled psycopg SQL transactions' },
    ],
    architecture: [
      {
        id: 'py-core',
        layer: 'Client',
        title: 'Custom HTTP Core',
        tech: 'Python http.server · app/core',
        description: 'Zero-framework HTTP server wrapping raw requests, responses, route matching, and handler dispatch.',
        details: ['Custom Request / Response objects', 'Environment-based config loading', 'Structured entry point (python -m app.main)'],
      },
      {
        id: 'py-api',
        layer: 'API',
        title: 'Routes & Controllers',
        tech: 'app/routes · app/controllers',
        description: 'Modular per-feature route registration delegating HTTP concerns to thin controller classes.',
        details: ['Clean separation from business logic', 'Reusable pagination & response helpers', 'Custom exception mapping'],
      },
      {
        id: 'py-sec',
        layer: 'Security',
        title: 'Validators & Exceptions',
        tech: 'app/validators · app/exceptions',
        description: 'Explicit input validation and typed domain exceptions guarding every write path.',
        details: ['Strict payload & type validation', 'Consistent error response envelopes', 'Cross-cutting logging decorators'],
      },
      {
        id: 'py-db',
        layer: 'Database',
        title: 'PostgreSQL Pool & Repositories',
        tech: 'PostgreSQL · psycopg · SQL',
        description: 'Managed database connection pool, explicit transaction boundaries, and raw SQL repositories.',
        details: ['Data classes for User, Expense & Money', 'Transactional SQL persistence', 'Documented ERD & architecture'],
      },
    ],
  },
  {
    id: 'grpc-microservices',
    title: 'gRPC Microservices',
    tagline: 'Fast Service-to-Service Communication (TypeScript + Live Streaming)',
    category: 'Microservices',
    previewType: 'grpc',
    description:
      'A backend project showing how two separate services (users and orders) talk to each other quickly and securely using gRPC — supporting one-time requests, live status updates, two-way streaming, and token-based security.',
    problem:
      'Growing apps split into smaller services that need fast, reliable communication. This project demonstrates modern backend patterns used in large-scale systems.',
    role: 'Backend Developer — designed service contracts, streaming responses, authentication checks, and step-by-step documentation.',
    stack: ['TypeScript', 'Node.js', 'gRPC', 'Protocol Buffers', 'HTTP/2', 'Metadata Auth', 'Postman'],
    githubUrl: 'https://github.com/jigarpatel1507/gRPC-Mircroservcies',
    githubAccount: 'jigarpatel1507',
    highlights: [
      'Contract-first schema design using proto/user.proto across decoupled user-service and order-service.',
      'Implements Unary RPC, Server Streaming, and concurrent Bi-directional Streaming over HTTP/2.',
      'Metadata-based Bearer token authentication rejecting unauthorized calls with gRPC status 16 (UNAUTHENTICATED).',
      'Clean error mapping covering INVALID_ARGUMENT (3), NOT_FOUND (5), and UNAVAILABLE (14).',
      'Ships with full architecture, API map, auth flow, Protobuf generation, and Postman testing guides.',
    ],
    sampleEndpoints: [
      { method: 'RPC', path: 'Unary: GetUser', note: 'Single request -> single response' },
      { method: 'RPC', path: 'Server Stream: OrderUpdates', note: 'Progressive status stream' },
      { method: 'RPC', path: 'Bi-di Stream: LiveTracking', note: 'Two-way ETA & coordinate stream' },
      { method: 'RPC', path: 'Auth: Metadata Bearer Token', note: 'Returns status 16 if invalid' },
    ],
    architecture: [
      {
        id: 'gr-client',
        layer: 'Client',
        title: 'order-service (gRPC Client)',
        tech: 'TypeScript · @grpc/grpc-js',
        description: 'Invoker microservice attaching Bearer auth metadata and consuming unary & streaming responses.',
        details: ['Runs automated demo flows (npm run demo:all)', 'Typed Promise & event-stream wrappers', 'Independent port & env configuration'],
      },
      {
        id: 'gr-sec',
        layer: 'Security',
        title: 'Metadata Bearer Auth',
        tech: 'gRPC Metadata · Status Codes',
        description: 'Extracts authorization header from gRPC call metadata before executing RPC handlers.',
        details: ['Rejects invalid/missing tokens with code 16', 'Validates payload arguments (code 3)', 'Production path ready for mTLS & interceptors'],
      },
      {
        id: 'gr-api',
        layer: 'API',
        title: 'user-service (gRPC Server)',
        tech: 'HTTP/2 · Protobuf Contract',
        description: 'Binary contract server exposing Unary, Server Streaming, and Bi-directional Streaming RPCs.',
        details: ['Compact binary wire format via Protobuf', 'Low-latency HTTP/2 multiplexing', 'Shared proto/user.proto contract'],
      },
    ],
  },
  {
    id: 'easy-picker',
    title: 'Easy Pick',
    tagline: 'Online Multi-Seller Shopping Website (React + Spring Boot)',
    category: 'Spring Boot',
    previewType: 'ecommerce',
    previewImage: 'images/easy-picker-preview.png',
    description:
      'A complete online shopping platform where Admins, Sellers, and Customers each have their own workspace — featuring product browsing, seller onboarding, shopping cart, order tracking, and secure login.',
    problem:
      'Multi-seller stores need separate tools for sellers to manage inventory, admins to oversee orders, and shoppers to check out smoothly. Easy Pick brings all three together.',
    role: 'Full Stack Developer — built the React shopping UI, Java Spring Boot backend APIs, MySQL database, and Docker setup.',
    stack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'Spring Boot', 'JWT', 'MySQL', 'Docker'],
    githubUrl: 'https://github.com/jigarpatel1507/Easy_Pick',
    githubAccount: 'jigarpatel1507',
    highlights: [
      'Type-safe React + TypeScript storefront styled with Tailwind CSS and powered by Redux Toolkit.',
      'Layered Spring Boot MVC REST backend integrated with MySQL via Spring Data JPA.',
      'JWT-based authentication with distinct role-based authorization for Admin, Vendor, and Customer.',
      'Containerized backend setup with Dockerfile plus real product catalog, cart & order fulfillment flows.',
      'Published with full UI snapshots inside the repository (Project_Snap_Shots).',
    ],
    sampleEndpoints: [
      { method: 'POST', path: '/api/v1/auth/authenticate', note: 'JWT login across 3 roles' },
      { method: 'GET', path: '/api/v1/products?vendorId=...', note: 'Catalog & vendor filtering' },
      { method: 'POST', path: '/api/v1/vendor/products', note: 'Vendor-guarded inventory add' },
      { method: 'POST', path: '/api/v1/orders', note: 'Order creation from cart' },
      { method: 'PATCH', path: '/api/v1/orders/:id/fulfill', note: 'Fulfillment status transition' },
    ],
    architecture: [
      {
        id: 'ep-client',
        layer: 'Client',
        title: 'React + TypeScript Storefront',
        tech: 'React · TypeScript · Tailwind',
        description: 'Role-aware storefront and vendor/admin dashboards built with strongly typed UI components.',
        details: ['Customer catalog, search & cart views', 'Vendor onboarding & inventory panels', 'Admin oversight & order views'],
      },
      {
        id: 'ep-state',
        layer: 'State',
        title: 'Redux Toolkit Cart & Auth',
        tech: 'Redux Toolkit',
        description: 'Handles cart totals, quantity mutations, user session, and role-gated navigation cleanly.',
        details: ['Synchronized cart state across views', 'Typed selectors & dispatch hooks', 'Persistent session restoration'],
      },
      {
        id: 'ep-api',
        layer: 'API',
        title: 'Spring Boot MVC Services',
        tech: 'Spring Boot · Java · Docker',
        description: 'Controller–Service–Repository architecture exposing RESTful endpoints for catalog and orders.',
        details: ['Clean DTO & entity separation', 'Spring Data JPA repositories', 'Dockerfile for containerized runs'],
      },
      {
        id: 'ep-auth',
        layer: 'Security',
        title: '3-Role JWT Authorization',
        tech: 'JWT · RBAC',
        description: 'Strict role-based endpoint security isolating Admin, Vendor, and Customer actions.',
        details: ['Token verification filter chain', 'Role-specific route protection', 'Least-privilege endpoints'],
      },
      {
        id: 'ep-db',
        layer: 'Database',
        title: 'MySQL Relational Schema',
        tech: 'MySQL',
        description: 'Relational tables connecting users, vendors, products, carts, and orders with referential integrity.',
        details: ['Foreign-key relationships across entities', 'Order history & fulfillment tracking', 'Indexed catalog queries'],
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering',
    field: 'Computer Science & Engineering',
    institution: "Shri S'ad Vidhya Mandal Institute of Technology (GTU)",
    period: '2021 – 2025',
    score: '9.15 / 10.0',
    scoreLabel: 'CGPA',
    primary: true,
  },
  {
    degree: 'Class 12',
    field: 'Higher Secondary Education',
    institution: 'Narayan Vidya Vihar School',
    period: '2019 – 2021',
    score: '84%',
    scoreLabel: 'Score',
  },
  {
    degree: 'Class 10',
    field: 'Secondary School Education',
    institution: 'J. B. Mody Vidyalaya',
    period: '2018 – 2019',
    score: '86%',
    scoreLabel: 'Score',
  },
];

// Read-only payloads powering the Interactive API Inspector
export const API_ENDPOINTS = [
  {
    id: 'profile',
    method: 'GET' as const,
    path: '/api/v1/profile',
    description: 'Core identity, both GitHub accounts & availability status',
    status: 200,
    payload: {
      name: SITE_CONFIG.name,
      role: SITE_CONFIG.role,
      currentPosition: {
        title: SITE_CONFIG.currentRole,
        company: SITE_CONFIG.currentCompany,
        period: SITE_CONFIG.experienceSpan,
        progression: 'Intern -> Full-Time',
      },
      aiWorkflow: ['Claude (Anthropic)'],
      availability: SITE_CONFIG.availability,
      location: SITE_CONFIG.location,
      links: {
        githubPrimary: SITE_CONFIG.githubUrl,
        githubSecondary: SITE_CONFIG.secondaryGithubUrl,
        linkedin: SITE_CONFIG.linkedinUrl,
        email: SITE_CONFIG.email,
      },
    },
  },
  {
    id: 'skills',
    method: 'GET' as const,
    path: '/api/v1/skills',
    description: 'Categorized full-stack, Python, PostgreSQL, views & AI skills',
    status: 200,
    payload: {
      frontend: ['React.js', 'Next.js', 'Redux Toolkit', 'RTK Query', 'Tailwind CSS', 'shadcn/ui'],
      backend: ['Node.js', 'Express.js', 'Spring Boot', 'gRPC & Protobuf', 'Socket.io', 'RabbitMQ', 'JWT & RBAC'],
      languages: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'SQL', 'Java'],
      databases: {
        relational: ['MySQL (primary)', 'PostgreSQL'],
        sqlConcepts: ['SQL Views', 'Stored Procedures', 'Triggers', 'Indexing', 'Query Tuning'],
        ormAndNoSql: ['Prisma ORM', 'MongoDB'],
      },
      aiAndTools: ['Claude (Anthropic)', 'Git & GitHub Actions', 'Postman', 'Docker (Basics)', 'Hostinger', 'FTP'],
    },
  },
  {
    id: 'projects',
    method: 'GET' as const,
    path: '/api/v1/projects',
    description: '7 featured systems (Enterprise + both GitHub accounts)',
    status: 200,
    payload: {
      count: PROJECTS.length,
      accounts: [SITE_CONFIG.githubUsername, SITE_CONFIG.secondaryGithubUsername],
      data: PROJECTS.map((p) => ({
        id: p.id,
        title: p.title,
        category: p.category,
        visibility: p.visibility ?? 'public',
        githubAccount: p.githubAccount ?? null,
        repository: p.githubUrl ?? null,
        liveDemo: p.liveUrl ?? null,
        stack: p.stack,
        layers: p.architecture.map((n) => n.layer),
      })),
    },
  },
  {
    id: 'experience',
    method: 'GET' as const,
    path: '/api/v1/experience',
    description: 'Verified industry software engineering timeline',
    status: 200,
    payload: {
      data: EXPERIENCES.map((e) => ({
        role: e.role,
        company: e.company,
        period: e.period,
        progression: e.progression ?? null,
        stack: e.stack,
      })),
    },
  },
];
