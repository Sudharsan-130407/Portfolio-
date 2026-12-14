import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Phone,
  Search,
  Settings2,
  Sun,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  ContactConfig,
  DEFAULT_CONTACT_CONFIG,
  PROFILE,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
  RESUME_PDF_PATH,
  SKILL_GROUPS,
  STACK_MARQUEE,
} from './data/resumeData';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { ContactConfigModal } from './components/ContactConfigModal';

const CONTACT_STORAGE_KEY = 'sam_stalin_portfolio_contact_v1';
const THEME_STORAGE_KEY = 'sam_stalin_portfolio_theme_v1';

const CATEGORY_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'vision', label: 'AI & Vision' },
  { id: 'llm-web', label: 'LLMs & Web' },
  { id: 'systems', label: 'Systems' },
];

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return false;
    } catch {
      return false;
    }
  });

  const [contactConfig, setContactConfig] = useState<ContactConfig>(() => {
    try {
      const saved = localStorage.getItem(CONTACT_STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_CONTACT_CONFIG, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage read error
    }
    return DEFAULT_CONTACT_CONFIG;
  });

  const [heroShowcaseId, setHeroShowcaseId] = useState<string>('neurolife');
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [skillQuery, setSkillQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [isContactConfigOpen, setIsContactConfigOpen] = useState<boolean>(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageSubject, setMessageSubject] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [formFeedback, setFormFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage write error
    }
  }, [darkMode]);

  const handleSaveContactConfig = (next: ContactConfig) => {
    setContactConfig(next);
    try {
      localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage write error
    }
  };

  const handleCopy = async (label: string, value: string) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  const heroShowcaseProject = useMemo(
    () => PROJECTS.find((p) => p.id === heroShowcaseId) ?? PROJECTS[0],
    [heroShowcaseId]
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const normalizedSkillQuery = skillQuery.trim().toLowerCase();

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !messageBody.trim()) {
      setFormFeedback({
        type: 'error',
        text: 'Please fill in your name, email address, and message before sending.',
      });
      return;
    }

    if (contactConfig.email) {
      const subject = encodeURIComponent(
        messageSubject.trim() || `Portfolio Inquiry from ${senderName.trim()}`
      );
      const body = encodeURIComponent(
        `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${messageBody.trim()}`
      );
      window.location.href = `mailto:${contactConfig.email}?subject=${subject}&body=${body}`;
      setFormFeedback({
        type: 'success',
        text: `Opening your mail client to send this note to ${contactConfig.email}.`,
      });
    } else {
      setFormFeedback({
        type: 'success',
        text: `Thank you, ${senderName.trim()}. Your message draft has been prepared—add an email under Configure Contact Links to route inquiries directly to your inbox.`,
      });
    }

    setSenderName('');
    setSenderEmail('');
    setMessageSubject('');
    setMessageBody('');
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#FAFAFB] dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100 transition-colors duration-200"
    >
      {/* Top Bar: Strictly 1 row, 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 dark:border-zinc-800 bg-[#FAFAFB]/90 dark:bg-[#09090B]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 whitespace-nowrap shrink-0"
          >
            {PROFILE.name}
          </a>

          {/* Zone 2: 4 clean single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600 dark:text-zinc-400"
          >
            <a
              href="#projects"
              className="hover:text-zinc-900 dark:hover:text-zinc-50 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Projects
            </a>
            <a
              href="#skills"
              className="hover:text-zinc-900 dark:hover:text-zinc-50 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Skills
            </a>
            <a
              href="#experience"
              className="hover:text-zinc-900 dark:hover:text-zinc-50 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Experience
            </a>
            <a
              href="#contact"
              className="hover:text-zinc-900 dark:hover:text-zinc-50 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsResumeOpen(true)}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              View Resume
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Split-Screen Hero */}
        <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-12 pb-14 lg:pt-20 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Typographic Hierarchy */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs sm:text-sm font-mono text-zinc-500 dark:text-zinc-400">
                {PROFILE.roleSummary} · {PROFILE.institution}
              </p>

              <h1
                className="font-display font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.08] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
              >
                {PROFILE.headline}
              </h1>

              <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300 max-w-xl">
                {PROFILE.bio}
              </p>

              <p className="text-sm text-zinc-500 dark:text-zinc-400 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-zinc-400 shrink-0" />
                <span>{PROFILE.location}</span>
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <span>Explore Selected Work</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={RESUME_PDF_PATH}
                  download="Sam_Stalin_S_Resume.pdf"
                  className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume PDF</span>
                </a>
              </div>
            </div>

            {/* Right Column: Interactive System Architecture Showcase */}
            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
                  <div>
                    <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      Featured System Blueprints
                    </h2>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                      Interactive pipeline preview across shipped prototypes
                    </p>
                  </div>

                  {/* Interactive Switcher Tabs */}
                  <div
                    role="tablist"
                    aria-label="Featured system blueprints"
                    className="flex items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-800"
                  >
                    {PROJECTS.slice(0, 3).map((proj) => {
                      const active = proj.id === heroShowcaseProject.id;
                      const shortName =
                        proj.id === 'classroom-monitor' ? 'Classroom AI' : proj.title;
                      return (
                        <button
                          key={proj.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setHeroShowcaseId(proj.id)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-xs'
                              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                          }`}
                        >
                          {shortName}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Diagram Frame */}
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4">
                  <ArchitectureDiagram project={heroShowcaseProject} compact />
                </div>

                {/* Blueprint Caption & Direct Actions */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      {heroShowcaseProject.index} · {heroShowcaseProject.categoryLabel}
                    </p>
                    <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {heroShowcaseProject.architectureSummary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      {heroShowcaseProject.stack.join(' · ')}
                    </span>

                    <div className="flex items-center gap-4 shrink-0">
                      {heroShowcaseProject.liveUrl && (
                        <a
                          href={heroShowcaseProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                        >
                          <span>{heroShowcaseProject.liveLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(heroShowcaseProject)}
                        className="text-xs font-medium text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
                      >
                        Inspect Case Study
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column summary strip below hero split */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-white dark:bg-zinc-900 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 dark:divide-zinc-800 overflow-hidden">
            <div className="p-6">
              <p className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 tabular-nums">
                05
              </p>
              <p className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                Engineered AI &amp; Systems Projects
              </p>
            </div>
            <div className="p-6 border-l border-zinc-200 dark:border-zinc-800 lg:border-l-0">
              <p className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 tabular-nums">
                {PROFILE.graduationYear}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                B.Tech AI &amp; ML Graduation
              </p>
            </div>
            <div className="p-6">
              <p className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 tabular-nums">
                04
              </p>
              <p className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                Core Technical Stack Domains
              </p>
            </div>
            <div className="p-6 border-l border-zinc-200 dark:border-zinc-800 lg:border-l-0">
              <a
                href="https://neurolifeai.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 font-mono text-base sm:text-lg font-semibold tracking-tight text-blue-600 dark:text-blue-400 hover:underline"
              >
                <span className="truncate">neurolifeai.netlify.app</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <p className="mt-1.5 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                Live Deployed Rehabilitation App
              </p>
            </div>
          </div>
        </section>

        {/* Subtle Editorial Stack Divider Ribbon */}
        <div
          aria-hidden="true"
          className="border-y border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden py-3.5"
        >
          <div className="animate-marquee text-xs font-mono text-zinc-500 dark:text-zinc-400">
            {[...STACK_MARQUEE, ...STACK_MARQUEE].map((item, idx) => (
              <span key={idx} className="inline-flex items-center whitespace-nowrap">
                <span className="px-4">{item}</span>
                <span className="text-zinc-300 dark:text-zinc-700">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Projects Bento Section */}
        <section id="projects" className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-mono text-blue-600 dark:text-blue-400">
                01. Selected Engineering Work
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
                Production prototypes &amp; applied AI systems
              </h2>
            </div>

            {/* Interactive Segmented Category Filter */}
            <div
              role="group"
              aria-label="Filter projects by domain"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 self-start md:self-auto"
            >
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const isWide = project.featured && activeCategory === 'all';
              return (
                <article
                  key={project.id}
                  className={`rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700 ${
                    isWide ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        {project.index} · {project.categoryLabel}
                      </p>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                        >
                          <span>Live App</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                        {project.title}
                      </h3>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {project.summary}
                    </p>

                    {isWide ? (
                      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4">
                        <ArchitectureDiagram project={project} compact />
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2.5 pt-1">
                        {project.pipeline.map((step, idx) => (
                          <div
                            key={step.label}
                            className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-3 py-2.5"
                          >
                            <span className="block font-mono text-[10px] text-blue-600 dark:text-blue-400 tabular-nums">
                              0{idx + 1}
                            </span>
                            <span className="block text-xs font-medium text-zinc-800 dark:text-zinc-200 truncate mt-0.5">
                              {step.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      {project.stack.join(' · ')}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600 rounded-sm"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Technical Skills Section */}
        <section
          id="skills"
          className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-mono text-blue-600 dark:text-blue-400">
                  02. Technical Capabilities
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
                  Languages, frameworks &amp; infrastructure
                </h2>
              </div>

              {/* Functional skill finder */}
              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={skillQuery}
                  onChange={(e) => setSkillQuery(e.target.value)}
                  placeholder="Filter stack (e.g. PyTorch, RAG)"
                  aria-label="Filter technical skills"
                  className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFB] dark:bg-zinc-900 pl-10 pr-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-2 focus:outline-blue-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SKILL_GROUPS.map((group) => {
                const matchingCount = normalizedSkillQuery
                  ? group.items.filter((item) =>
                      item.toLowerCase().includes(normalizedSkillQuery)
                    ).length
                  : group.items.length;

                return (
                  <div
                    key={group.id}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFB] dark:bg-zinc-900 p-6 sm:p-8 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-2">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                          {group.index}. {group.title}
                        </h3>
                        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0">
                          {matchingCount} items
                        </span>
                      </div>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        {group.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap gap-x-4 gap-y-2.5 text-sm">
                      {group.items.map((item, idx) => {
                        const isMatch =
                          normalizedSkillQuery.length > 0 &&
                          item.toLowerCase().includes(normalizedSkillQuery);
                        const isDimmed =
                          normalizedSkillQuery.length > 0 && !isMatch;

                        return (
                          <React.Fragment key={item}>
                            <span
                              className={`transition-opacity ${
                                isMatch
                                  ? 'font-semibold text-blue-600 dark:text-blue-400'
                                  : isDimmed
                                  ? 'opacity-30 text-zinc-500 dark:text-zinc-500'
                                  : 'font-medium text-zinc-800 dark:text-zinc-200'
                              }`}
                            >
                              {item}
                            </span>
                            {idx < group.items.length - 1 && (
                              <span
                                aria-hidden="true"
                                className="text-zinc-300 dark:text-zinc-700 select-none"
                              >
                                /
                              </span>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Education & Simulations / Hackathons Section */}
        <section
          id="experience"
          className="border-t border-zinc-200 dark:border-zinc-800 max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24"
        >
          <div className="space-y-2 max-w-2xl mb-10">
            <p className="text-xs font-mono text-blue-600 dark:text-blue-400">
              03. Academic Foundation &amp; Simulations
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
              Education, hackathons &amp; industry simulations
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Education Column */}
            <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  Education · Expected Graduation {PROFILE.graduationYear}
                </p>
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                    {PROFILE.institution}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                    Trichirappalli, Tamil Nadu, India
                  </p>
                </div>
                <p className="text-base font-medium text-zinc-800 dark:text-zinc-200">
                  Bachelor of Technology (B.Tech) in Artificial Intelligence and Machine Learning
                </p>
              </div>

              <div className="pt-5 border-t border-zinc-200 dark:border-zinc-800 space-y-2.5">
                <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  Relevant Coursework
                </p>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {PROFILE.coursework.join(' · ')}
                </p>
              </div>
            </div>

            {/* Simulations, Hackathons & Certifications Column */}
            <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 divide-y divide-zinc-200 dark:divide-zinc-800 flex flex-col justify-between">
              {ACHIEVEMENTS.map((item, idx) => (
                <div
                  key={item.id}
                  className={idx === 0 ? 'pb-6' : idx === ACHIEVEMENTS.length - 1 ? 'pt-6' : 'py-6'}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                      {item.title}
                    </h3>
                    {item.timeframe && (
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 shrink-0 tabular-nums">
                        {item.timeframe}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-mono text-blue-600 dark:text-blue-400 mt-1">
                    {item.context}
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 mt-2.5">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Live Profile Configuration Section */}
        <section
          id="contact"
          className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Contact Directory */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <p className="text-xs font-mono text-blue-600 dark:text-blue-400">
                    04. Connect
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
                    Open to internships, research &amp; collaborations
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                    Based in {PROFILE.location}. Reach out directly for AI/ML engineering roles, hackathon collaborations, or full-stack web builds.
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFB] dark:bg-zinc-900 p-6 space-y-4">
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                    <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      Direct Channels
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsContactConfigOpen(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      <Settings2 className="w-3.5 h-3.5" />
                      <span>Configure Contact Links</span>
                    </button>
                  </div>

                  {/* Email Row */}
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
                      {contactConfig.email ? (
                        <a
                          href={`mailto:${contactConfig.email}`}
                          className="text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 truncate"
                        >
                          {contactConfig.email}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setIsContactConfigOpen(true)}
                          className="text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 text-left truncate"
                        >
                          Add email address
                        </button>
                      )}
                    </div>
                    {contactConfig.email && (
                      <button
                        type="button"
                        onClick={() => handleCopy('email', contactConfig.email)}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 shrink-0"
                      >
                        {copiedField === 'email' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {/* Phone Row */}
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-3 min-w-0">
                      <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                      {contactConfig.phone ? (
                        <a
                          href={`tel:${contactConfig.phone}`}
                          className="text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 truncate font-mono text-xs sm:text-sm"
                        >
                          {contactConfig.phone}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setIsContactConfigOpen(true)}
                          className="text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 text-left truncate"
                        >
                          Add phone number
                        </button>
                      )}
                    </div>
                  </div>

                  {/* LinkedIn Row */}
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-3 min-w-0">
                      <Linkedin className="w-4 h-4 text-zinc-400 shrink-0" />
                      {contactConfig.linkedin ? (
                        <a
                          href={contactConfig.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 truncate"
                        >
                          <span className="truncate">LinkedIn Profile</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setIsContactConfigOpen(true)}
                          className="text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 text-left truncate"
                        >
                          Add LinkedIn URL
                        </button>
                      )}
                    </div>
                  </div>

                  {/* GitHub Row */}
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-3 min-w-0">
                      <Github className="w-4 h-4 text-zinc-400 shrink-0" />
                      {contactConfig.github ? (
                        <a
                          href={contactConfig.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 truncate"
                        >
                          <span className="truncate">GitHub Repositories</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setIsContactConfigOpen(true)}
                          className="text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 text-left truncate"
                        >
                          Add GitHub URL
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Message Composer Form */}
              <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFB] dark:bg-zinc-900 p-6 sm:p-8">
                <h3 className="font-display text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                  Send a Message
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                  Share project details, internship opportunities, or technical questions.
                </p>

                <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-2 focus:outline-blue-600"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="jane@company.com"
                        className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-2 focus:outline-blue-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={messageSubject}
                      onChange={(e) => setMessageSubject(e.target.value)}
                      placeholder="AI/ML Internship Opportunity or Project Collaboration"
                      className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-2 focus:outline-blue-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={messageBody}
                      onChange={(e) => setMessageBody(e.target.value)}
                      placeholder="Write your message here..."
                      className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-2 focus:outline-blue-600 resize-y"
                    />
                  </div>

                  {formFeedback && (
                    <div
                      role="status"
                      className={`rounded-lg border px-4 py-3 text-xs sm:text-sm flex items-start gap-2.5 ${
                        formFeedback.type === 'error'
                          ? 'border-red-300 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-200'
                          : 'border-blue-200 dark:border-blue-900/60 bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-100'
                      }`}
                    >
                      {formFeedback.type === 'error' ? (
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      ) : (
                        <Check className="w-4 h-4 shrink-0 mt-0.5" />
                      )}
                      <span>{formFeedback.text}</span>
                    </div>
                  )}

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      <span>Send Message</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-[#FAFAFB] dark:bg-[#09090B]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <p>
            © 2026 {PROFILE.name} · {PROFILE.location}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setIsResumeOpen(true)}
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
            >
              Resume PDF
            </button>
            <button
              type="button"
              onClick={() => setIsContactConfigOpen(true)}
              className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
            >
              Edit Contact Info
            </button>
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
            >
              {darkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span>Light Theme</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>Dark Theme</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
      <ContactConfigModal
        isOpen={isContactConfigOpen}
        currentConfig={contactConfig}
        onSave={handleSaveContactConfig}
        onClose={() => setIsContactConfigOpen(false)}
      />
    </div>
  );
}
