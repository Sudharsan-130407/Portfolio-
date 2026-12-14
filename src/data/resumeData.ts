export type ProjectCategory = 'all' | 'vision' | 'llm-web' | 'systems';

export interface PipelineStep {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  summary: string;
  highlights: string[];
  architectureSummary: string;
  pipeline: PipelineStep[];
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  timeframe?: string;
  context: string;
  description: string;
}

export interface ContactConfig {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
}

export const RESUME_PDF_PATH = '/assets/aistudio/Sam_Stalin_S_Resume_ddac7a8b.pdf';

export const PROFILE = {
  name: 'Sam Stalin S',
  headline: 'Engineering intelligent systems from edge vision to RAG.',
  roleSummary: 'B.Tech Artificial Intelligence & Machine Learning',
  institution: 'SRM TRP Engineering College',
  location: 'Trichirappalli, Tamil Nadu, India',
  graduationYear: '2029',
  bio: 'Undergraduate AI & Machine Learning engineer focused on real-time computer vision, retrieval-augmented language workflows, multi-factor web security, and lightweight systems tooling.',
  coursework: [
    'Data Structures',
    'Operating Systems',
    'Discrete Mathematics',
    'Software Engineering',
    'Java Programming',
    'Electrochemistry',
  ],
};

export const DEFAULT_CONTACT_CONFIG: ContactConfig = {
  email: '',
  phone: '',
  linkedin: '',
  github: '',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'neurolife',
    index: '01',
    title: 'NeuroLife',
    subtitle: 'Stroke Rehabilitation & Emergency Monitoring Platform',
    category: 'vision',
    categoryLabel: 'Computer Vision & Full-Stack',
    stack: ['Python', 'Computer Vision', 'Web Technologies', 'Netlify'],
    liveUrl: 'https://neurolifeai.netlify.app',
    liveLabel: 'neurolifeai.netlify.app',
    featured: true,
    summary:
      'Full-stack remote stroke rehabilitation and patient safety web platform combining continuous picture-in-picture monitoring, Eye Aspect Ratio blink emergency triggers, and multilingual recovery support.',
    highlights: [
      'Deployed a full-stack rehabilitation and safety web application (neurolifeai.netlify.app) featuring continuous picture-in-picture patient monitoring and Eye Aspect Ratio (EAR) blink detection to trigger automated emergency alerts.',
      'Integrated interactive physiotherapy routines, AI-powered medical document analysis, and multilingual voice assistance to support accessible remote patient recovery.',
    ],
    architectureSummary:
      'Browser-first video telemetry passes facial landmarks into an EAR blink detector while running parallel physiotherapy tracking, document parsing, and multilingual voice feedback.',
    pipeline: [
      { label: 'PiP Video Feed', detail: 'Continuous webcam stream' },
      { label: 'EAR Blink Engine', detail: 'Eye Aspect Ratio detection' },
      { label: 'Alert Dispatcher', detail: 'Automated emergency trigger' },
      { label: 'Recovery Suite', detail: 'Physio routines & voice AI' },
    ],
  },
  {
    id: 'classroom-monitor',
    index: '02',
    title: 'AI-Powered Automated Classroom Monitoring',
    subtitle: 'Real-Time Multi-Modal Surveillance Prototype',
    category: 'vision',
    categoryLabel: 'Computer Vision & Audio AI',
    stack: ['Python', 'YOLOv8', 'MediaPipe', 'Audio Classification'],
    summary:
      'Multi-modal surveillance prototype fusing YOLOv8 object detection, MediaPipe pose landmarks, and acoustic classification to flag classroom incidents automatically.',
    highlights: [
      'Engineered a real-time multi-modal surveillance prototype combining computer vision (YOLOv8, MediaPipe) and audio classification to detect physical altercations, excessive classroom noise, and unauthorized exits.',
      'Automated instant incident alerts to faculty and school administrators, reducing manual monitoring overhead and improving campus response times.',
    ],
    architectureSummary:
      'Dual visual and acoustic streams synchronize frame-level pose/object inference with decibel and sound-class classifiers before routing verified alerts to faculty dashboards.',
    pipeline: [
      { label: 'YOLOv8 + MediaPipe', detail: 'Pose & exit detection' },
      { label: 'Audio Classifier', detail: 'Noise threshold & event ID' },
      { label: 'Event Fusion', detail: 'Multi-modal rule correlation' },
      { label: 'Faculty Alerting', detail: 'Instant incident notification' },
    ],
  },
  {
    id: 'campus-ai',
    index: '03',
    title: 'CampusAI',
    subtitle: 'NextGen Smart Campus Platform',
    category: 'llm-web',
    categoryLabel: 'LLMs & Retrieval-Augmented Generation',
    stack: ['Python', 'LLMs', 'Retrieval-Augmented Generation (RAG)'],
    summary:
      'Unified campus intelligence hub featuring a RAG conversational assistant for academic policies, accessible campus navigation, research matchmaking, and predictive Course Outcome analytics.',
    highlights: [
      'Architected a unified campus assistant integrating a RAG-based conversational agent for instant academic policy queries, accessible campus navigation, and research collaborator matchmaking.',
      'Developed predictive Course Outcome (CO) analytics modules to help students and faculty track academic performance metrics.',
    ],
    architectureSummary:
      'Indexed institutional handbooks and faculty research profiles feed a vector retrieval layer for grounded LLM answers alongside structured Course Outcome prediction models.',
    pipeline: [
      { label: 'Policy & Research Corpus', detail: 'Chunked institutional docs' },
      { label: 'RAG Retriever', detail: 'Semantic context lookup' },
      { label: 'Campus Agent', detail: 'Policy Q&A & matchmaking' },
      { label: 'CO Analytics', detail: 'Predictive outcome tracking' },
    ],
  },
  {
    id: 'campus-infra',
    index: '04',
    title: 'Campus Infrastructure & Maintenance Reporting',
    subtitle: 'Role-Based Issue Tracking & Three-Tier MFA',
    category: 'llm-web',
    categoryLabel: 'Full-Stack Web & Security',
    stack: ['Full-Stack Web', 'Multi-Factor Authentication'],
    summary:
      'Role-segregated campus facility management platform with dedicated student, maintenance staff, and administrator workflows protected by three-tier biometric and OTP authentication.',
    highlights: [
      'Built a role-based issue-tracking platform with dedicated dashboards for students, maintenance staff, and administrators to streamline campus facility repairs.',
      'Secured user access by implementing a three-tier multi-factor authentication workflow combining facial recognition, fingerprint verification, and OTP validation.',
    ],
    architectureSummary:
      'Sequential three-factor verification gates entry into role-isolated operational views for ticket submission, technician dispatch, and administrative audit.',
    pipeline: [
      { label: 'Facial Recognition', detail: 'Tier 1 visual identity' },
      { label: 'Fingerprint Check', detail: 'Tier 2 biometric check' },
      { label: 'OTP Validation', detail: 'Tier 3 one-time code' },
      { label: 'Role Dashboards', detail: 'Student · Staff · Admin' },
    ],
  },
  {
    id: 'cache-sentry',
    index: '05',
    title: 'CacheSentry (Disk Guard)',
    subtitle: 'Desktop Storage Monitoring Utility',
    category: 'systems',
    categoryLabel: 'Systems & Desktop Utility',
    stack: ['C++', 'Python'],
    summary:
      'Lightweight desktop systems daemon that continuously monitors cache memory and temporary file growth against configurable thresholds and triggers proactive cleanup alerts.',
    highlights: [
      'Developed a lightweight desktop utility that continuously tracks system cache memory and temporary file accumulation against user-defined storage thresholds, triggering automated cleanup alerts to prevent system slowdowns.',
    ],
    architectureSummary:
      'Low-overhead C++ filesystem polling feeds threshold rules and Python alert triggers to keep local scratch directories from degrading workstation performance.',
    pipeline: [
      { label: 'Directory Watcher', detail: 'C++ cache & temp scanner' },
      { label: 'Threshold Engine', detail: 'User-defined quota rules' },
      { label: 'Growth Analyzer', detail: 'Accumulation delta check' },
      { label: 'Cleanup Alerts', detail: 'Automated desktop notice' },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    description: 'Core languages for systems programming, algorithmic problem-solving, and data querying.',
    items: ['Python', 'C++', 'Java', 'C', 'SQL'],
  },
  {
    id: 'ai-ml',
    index: '02',
    title: 'AI / Machine Learning & Data',
    description: 'Computer vision, multi-agent LLM orchestration, retrieval pipelines, and model explainability.',
    items: [
      'PyTorch',
      'YOLOv8',
      'MediaPipe',
      'Large Language Models (LLMs)',
      'Transformers',
      'Retrieval-Augmented Generation (RAG)',
      'LangChain',
      'CrewAI',
      'AutoGen',
      'Exploratory Data Analysis (EDA)',
      'SHAP',
    ],
  },
  {
    id: 'web-cloud',
    index: '03',
    title: 'Web, Cloud & Databases',
    description: 'Relational and graph persistence paired with Linux server orchestration and static/edge hosting.',
    items: [
      'HTML/CSS/JavaScript',
      'PostgreSQL',
      'Neo4j',
      'Nginx',
      'systemd',
      'Linux',
      'Netlify',
      'GitHub Pages',
    ],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Developer & Testing Tools',
    description: 'Build automation, load testing, workflow automation, notebooks, and interface prototyping.',
    items: [
      'Git',
      'VS Code',
      'Apache Maven',
      'Apache Tomcat',
      'Apache JMeter',
      'n8n',
      'Google Colab',
      'Kaggle',
      'Figma',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'tata-guildium',
    title: 'Tata & Guildium Data Analytics Virtual Simulation',
    timeframe: 'Dec 2026',
    context: 'Data Analytics · Explainable AI · Compliance',
    description:
      'Conducted exploratory data analysis (EDA) and synthetic data validation for an AI-driven credit collections strategy, applying SHAP model interpretability and GDPR compliance frameworks.',
  },
  {
    id: 'competitive-hackathons',
    title: 'Competitive Programming & National Hackathons',
    timeframe: 'Ongoing',
    context: 'IIT Madras NeuroHack (Unstop) · LeetCode · HackerRank · Examly',
    description:
      'Active participant in national hackathons including IIT Madras NeuroHack via Unstop, alongside consistent algorithmic problem-solving across LeetCode, HackerRank, and Examly.',
  },
  {
    id: 'technical-portfolio',
    title: 'Technical Portfolio Engineering',
    timeframe: 'Ongoing',
    context: 'Full-Stack Web · AI/ML Prototypes',
    description:
      'Designed and deployed an interactive developer portfolio showcasing full-stack web applications and AI/ML prototypes.',
  },
];

export const STACK_MARQUEE = [
  'PyTorch',
  'YOLOv8',
  'MediaPipe',
  'LangChain',
  'Retrieval-Augmented Generation',
  'CrewAI',
  'AutoGen',
  'SHAP',
  'PostgreSQL',
  'Neo4j',
  'C++',
  'Python',
  'Nginx',
  'Linux',
];
