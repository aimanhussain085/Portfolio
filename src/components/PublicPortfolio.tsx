import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lock,
  Mail,
  MapPin,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { DEFAULT_SERVICES } from '../data/defaultData';
import {
  ContactInquiry,
  ProfileData,
  ProjectCategory,
  ProjectItem,
  ThemeMode,
} from '../types/portfolio';
import { Navbar } from './Navbar';
import { ProjectLightboxModal } from './ProjectLightboxModal';
import { ResilientImage } from './ResilientImage';

interface PublicPortfolioProps {
  profile: ProfileData;
  projects: ProjectItem[];
  theme: ThemeMode;
  onToggleTheme: (next: ThemeMode) => void;
  onOpenAdmin: () => void;
  onSubmitInquiry: (inquiry: Omit<ContactInquiry, 'id' | 'createdAt' | 'read'>) => void;
}

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Branding', 'Web Dev', 'IT'];

export function PublicPortfolio({
  profile,
  projects,
  theme,
  onToggleTheme,
  onOpenAdmin,
  onSubmitInquiry,
}: PublicPortfolioProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [serviceInterest, setServiceInterest] = useState('Graphic Design & Branding');
  const [messageBody, setMessageBody] = useState('');
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const categoryCounts = useMemo(() => {
    return {
      All: projects.length,
      Branding: projects.filter((p) => p.category === 'Branding').length,
      'Web Dev': projects.filter((p) => p.category === 'Web Dev').length,
      IT: projects.filter((p) => p.category === 'IT').length,
    };
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        activeFilter === 'All' || project.category === activeFilter;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.client.toLowerCase().includes(query) ||
        project.tags.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [projects, activeFilter, searchQuery]);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = messageBody.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email address, and project brief.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    onSubmitInquiry({
      name: trimmedName,
      email: trimmedEmail,
      service: serviceInterest,
      message: trimmedMessage,
    });

    setFormError('');
    setFormSubmitted(true);
    setSenderName('');
    setSenderEmail('');
    setMessageBody('');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 transition-colors duration-200">
      <Navbar brandName={profile.name} />

      <main className="flex-1">
        {/* Hero Split-Screen Section */}
        <section className="max-w-6xl mx-auto px-6 pt-12 pb-12 lg:pt-20 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Typographic Hierarchy & CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-between py-2">
              <div className="space-y-6">
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  {profile.kicker}
                </p>

                <h1 className="font-display font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance leading-[1.08] text-[clamp(2.25rem,4.2vw,3.5rem)]">
                  {profile.headline}
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-300 max-w-xl">
                  {profile.subheadline}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#work"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
                  >
                    <span>View Work</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-zinc-900 dark:text-zinc-100 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    Contact Me
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Full-height Studio Showcase Image */}
            <div className="lg:col-span-5">
              <div className="h-full min-h-[280px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                <ResilientImage
                  src={profile.heroImageUrl}
                  alt={`${profile.name}'s multidisciplinary design and development studio`}
                  fallbackTitle={profile.name}
                  fallbackCategory="Design & Systems Studio"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-width Strip Below Hero: Quantitative Metrics + Theme & Admin Controls */}
          <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-10">
              <div>
                <div className="font-display text-2xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50">
                  {projects.length}
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Published Case Studies
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50">
                  3
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Core Disciplines
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50">
                  6+ yrs
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Design &amp; IT Delivery
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50">
                  24h
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Inquiry Turnaround
                </div>
              </div>
            </div>

            {/* Workspace Utilities: Theme Mode & Admin Mode */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div
                role="group"
                aria-label="Color theme"
                className="inline-flex items-center p-1 rounded-lg bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
              >
                <button
                  type="button"
                  onClick={() => onToggleTheme('light')}
                  aria-pressed={theme === 'light'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    theme === 'light'
                      ? 'bg-white text-zinc-950 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleTheme('dark')}
                  aria-pressed={theme === 'dark'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    theme === 'dark'
                      ? 'bg-zinc-800 text-zinc-50 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>Dark</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin Mode</span>
              </button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40"
        >
          <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  About
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
                  {profile.aboutHeading}
                </h2>
                <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span>{profile.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{profile.availability}</span>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                <p>{profile.aboutBio}</p>
                <p>{profile.aboutSecondaryBio}</p>

                <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                    Core Tools &amp; Stack
                  </p>
                  <p className="text-sm text-zinc-800 dark:text-zinc-200">
                    Figma · Adobe Creative Suite · React · TypeScript · Tailwind CSS · Node.js · Linux · Cloud &amp; Network Security
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills & Services Grid */}
        <section
          id="services"
          className="border-t border-zinc-200 dark:border-zinc-800"
        >
          <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">
                Capabilities
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
                Three integrated disciplines under one studio practice.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DEFAULT_SERVICES.map((service) => (
                <div
                  key={service.number}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="font-mono-tabular text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">
                      {service.number}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 mb-6">
                      {service.summary}
                    </p>
                  </div>

                  <ul className="border-t border-zinc-200 dark:border-zinc-800 pt-4 space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                    {service.deliverables.map((item) => (
                      <li key={item} className="leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio / Projects Showcase */}
        <section
          id="work"
          className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40"
        >
          <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">
                  Selected Work
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
                  Projects across branding, web, and infrastructure.
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {/* Search input */}
                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search projects..."
                    aria-label="Search projects"
                    className="w-full sm:w-52 pl-9 pr-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                </div>

                {/* Interactive Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter projects by discipline"
                  className="inline-flex items-center p-1 rounded-lg bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 overflow-x-auto"
                >
                  {FILTER_OPTIONS.map((option) => {
                    const isActive = activeFilter === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveFilter(option)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                          isActive
                            ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                            : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                        }`}
                      >
                        {option}{' '}
                        <span className="tabular-nums text-zinc-400 dark:text-zinc-500 ml-0.5">
                          {categoryCounts[option]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-12 text-center">
                <p className="text-base font-medium text-zinc-900 dark:text-zinc-100 mb-2">
                  No projects match your current filter.
                </p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-5">
                  Try clearing your search query or switching to All disciplines.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('All');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project, index) => {
                  const isHeroCard =
                    activeFilter === 'All' &&
                    !searchQuery.trim() &&
                    index === 0 &&
                    filteredProjects.length >= 4;

                  return (
                    <article
                      key={project.id}
                      className={`group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden flex flex-col justify-between transition-colors hover:border-zinc-300 dark:hover:border-zinc-700 ${
                        isHeroCard ? 'md:col-span-2' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
                      >
                        <div
                          className={`w-full overflow-hidden bg-zinc-100 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 ${
                            isHeroCard ? 'aspect-[16/9]' : 'aspect-[4/3]'
                          }`}
                        >
                          <ResilientImage
                            src={project.imageUrl}
                            alt={project.title}
                            fallbackTitle={project.title}
                            fallbackCategory={project.category}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>

                        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                          <div className="space-y-2.5">
                            <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                              <span className="font-medium text-blue-600 dark:text-blue-400">
                                {project.category}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{project.year}</span>
                              {project.client && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="truncate">{project.client}</span>
                                </>
                              )}
                            </div>

                            <h3 className="font-display text-lg sm:text-xl font-semibold text-zinc-950 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                              {project.title}
                            </h3>

                            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 line-clamp-2">
                              {project.description}
                            </p>
                          </div>

                          {project.tags.length > 0 && (
                            <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                              {project.tags.map((tag, idx) => (
                                <span key={tag} className="inline-flex items-center gap-2">
                                  {idx > 0 && <span aria-hidden="true">·</span>}
                                  <span>{tag}</span>
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </button>

                      <div className="px-6 py-3.5 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                        >
                          View Case Study
                        </button>

                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-blue-600 dark:text-blue-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                          >
                            <span>Live Link</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="border-t border-zinc-200 dark:border-zinc-800"
        >
          <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">
                    Contact
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
                    Start a project or technical consultation.
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                    Share what you are building—whether a brand identity, a custom web application, or an IT infrastructure upgrade.
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-zinc-200 dark:border-zinc-800 text-sm">
                  <div className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300">
                    <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
                    <a
                      href={`mailto:${profile.email}`}
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300">
                    <MapPin className="w-4 h-4 text-zinc-400 shrink-0" />
                    <span>{profile.location}</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-5 text-sm font-medium">
                  {profile.githubUrl && (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {profile.linkedinUrl && (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {profile.behanceUrl && (
                    <a
                      href={profile.behanceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <span>Behance</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8">
                  {formSubmitted ? (
                    <div className="py-8 text-center space-y-4">
                      <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
                      <h3 className="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                        Message received
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-md mx-auto">
                        Thank you for reaching out. Your inquiry has been saved to {profile.name}&apos;s studio inbox and will receive a reply within 24 hours.
                      </p>
                      <button
                        type="button"
                        onClick={() => setFormSubmitted(false)}
                        className="px-4 py-2 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-5" noValidate>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                          >
                            Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={senderName}
                            onChange={(e) => {
                              setSenderName(e.target.value);
                              if (formError) setFormError('');
                            }}
                            placeholder="Your full name"
                            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                          >
                            Email
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={senderEmail}
                            onChange={(e) => {
                              setSenderEmail(e.target.value);
                              if (formError) setFormError('');
                            }}
                            placeholder="you@company.com"
                            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                        >
                          Service Discipline
                        </label>
                        <select
                          id="contact-service"
                          value={serviceInterest}
                          onChange={(e) => setServiceInterest(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        >
                          <option value="Graphic Design & Branding">Graphic Design &amp; Branding</option>
                          <option value="Web Development">Web Development</option>
                          <option value="IT & Technical Services">IT &amp; Technical Services</option>
                          <option value="Combined Creative & Technical">Combined Creative &amp; Technical</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                        >
                          Project Brief
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={messageBody}
                          onChange={(e) => {
                            setMessageBody(e.target.value);
                            if (formError) setFormError('');
                          }}
                          placeholder="Outline your timeline, scope, and objectives..."
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent resize-y"
                        />
                      </div>

                      {formError && (
                        <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                          {formError}
                        </p>
                      )}

                      <div className="flex items-center justify-end">
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-900"
                        >
                          <span>Send Inquiry</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-zinc-800 dark:text-zinc-200">
              {profile.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>Graphic Design, Web Development &amp; IT Solutions</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">© 2026</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onToggleTheme(theme === 'dark' ? 'light' : 'dark')}
              className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>

            <span aria-hidden="true">·</span>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Admin Mode</span>
            </button>
          </div>
        </div>
      </footer>

      <ProjectLightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
