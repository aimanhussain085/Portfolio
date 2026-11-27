import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Edit3,
  FolderKanban,
  Inbox,
  LogOut,
  Moon,
  Plus,
  RotateCcw,
  Search,
  Sun,
  Trash2,
  UserCog,
  X,
} from 'lucide-react';
import { PRESET_STUDIO_IMAGES } from '../data/defaultData';
import {
  ContactInquiry,
  ProfileData,
  ProjectCategory,
  ProjectItem,
  ThemeMode,
} from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface AdminDashboardProps {
  profile: ProfileData;
  projects: ProjectItem[];
  inquiries: ContactInquiry[];
  theme: ThemeMode;
  onToggleTheme: (next: ThemeMode) => void;
  onExitAdmin: () => void;
  onLockAdmin: () => void;
  onSaveProjects: (next: ProjectItem[]) => void;
  onSaveProfile: (next: ProfileData) => void;
  onSaveInquiries: (next: ContactInquiry[]) => void;
  onResetDefaults: () => void;
}

type AdminTab = 'projects' | 'profile' | 'inquiries';
type ProjectFilter = 'All' | ProjectCategory;

interface ProjectDraft {
  id?: string;
  title: string;
  category: ProjectCategory;
  year: string;
  client: string;
  imageUrl: string;
  tagsText: string;
  description: string;
  liveLink: string;
}

const EMPTY_DRAFT: ProjectDraft = {
  title: '',
  category: 'Branding',
  year: '2026',
  client: '',
  imageUrl: PRESET_STUDIO_IMAGES[0].url,
  tagsText: '',
  description: '',
  liveLink: '',
};

export function AdminDashboard({
  profile,
  projects,
  inquiries,
  theme,
  onToggleTheme,
  onExitAdmin,
  onLockAdmin,
  onSaveProjects,
  onSaveProfile,
  onSaveInquiries,
  onResetDefaults,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('projects');
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('All');
  const [projectSearch, setProjectSearch] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Project Editor Modal State
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [draft, setDraft] = useState<ProjectDraft>(EMPTY_DRAFT);
  const [editorError, setEditorError] = useState('');

  // Profile Form State
  const [profileForm, setProfileForm] = useState<ProfileData>(profile);
  const [profileSavedToast, setProfileSavedToast] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const unreadCount = useMemo(
    () => inquiries.filter((i) => !i.read).length,
    [inquiries]
  );

  const stats = useMemo(() => {
    return {
      total: projects.length,
      branding: projects.filter((p) => p.category === 'Branding').length,
      web: projects.filter((p) => p.category === 'Web Dev').length,
      it: projects.filter((p) => p.category === 'IT').length,
    };
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = projectSearch.trim().toLowerCase();
    return projects.filter((p) => {
      const catMatch = projectFilter === 'All' || p.category === projectFilter;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, projectFilter, projectSearch]);

  const openCreateModal = () => {
    setDraft(EMPTY_DRAFT);
    setEditorError('');
    setIsEditorOpen(true);
  };

  const openEditModal = (project: ProjectItem) => {
    setDraft({
      id: project.id,
      title: project.title,
      category: project.category,
      year: project.year,
      client: project.client,
      imageUrl: project.imageUrl,
      tagsText: project.tags.join(', '),
      description: project.description,
      liveLink: project.liveLink,
    });
    setEditorError('');
    setIsEditorOpen(true);
  };

  const handleSaveProjectDraft = (e: FormEvent) => {
    e.preventDefault();
    const title = draft.title.trim();
    const description = draft.description.trim();

    if (!title || !description) {
      setEditorError('Project title and description are required.');
      return;
    }

    const parsedTags = draft.tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const projectPayload: ProjectItem = {
      id: draft.id || `proj-${Date.now()}`,
      title,
      category: draft.category,
      year: draft.year.trim() || '2026',
      client: draft.client.trim() || 'Independent',
      imageUrl: draft.imageUrl.trim() || PRESET_STUDIO_IMAGES[0].url,
      tags: parsedTags,
      description,
      liveLink: draft.liveLink.trim(),
    };

    if (draft.id) {
      onSaveProjects(
        projects.map((p) => (p.id === draft.id ? projectPayload : p))
      );
    } else {
      onSaveProjects([projectPayload, ...projects]);
    }

    setIsEditorOpen(false);
    setEditorError('');
  };

  const handleDeleteProject = (id: string) => {
    onSaveProjects(projects.filter((p) => p.id !== id));
    setDeleteConfirmId(null);
  };

  const handleSaveProfileForm = (e: FormEvent) => {
    e.preventDefault();
    onSaveProfile(profileForm);
    setProfileSavedToast(true);
    setTimeout(() => setProfileSavedToast(false), 3000);
  };

  const handleToggleInquiryRead = (id: string) => {
    onSaveInquiries(
      inquiries.map((inq) =>
        inq.id === id ? { ...inq, read: !inq.read } : inq
      )
    );
  };

  const handleDeleteInquiry = (id: string) => {
    onSaveInquiries(inquiries.filter((inq) => inq.id !== id));
  };

  const handleExecuteReset = () => {
    onResetDefaults();
    setConfirmReset(false);
    setProfileSavedToast(true);
    setTimeout(() => setProfileSavedToast(false), 3000);
  };

  const breadcrumbLabel =
    activeTab === 'projects'
      ? 'Projects'
      : activeTab === 'profile'
      ? 'Profile & Bio'
      : 'Client Inquiries';

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50">
      {/* Sidebar Navigation (240px desktop) */}
      <aside className="w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col justify-between">
        <div>
          <div className="h-16 px-6 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800">
            <span className="font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              {profile.name} Studio
            </span>
            <button
              type="button"
              onClick={onExitAdmin}
              className="lg:hidden inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Portfolio</span>
            </button>
          </div>

          <nav aria-label="Admin navigation" className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab('projects')}
              className={`flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'projects'
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/60 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              <span className="inline-flex items-center gap-2.5">
                <FolderKanban className="w-4 h-4" />
                <span>Projects</span>
              </span>
              <span className="font-mono-tabular text-xs text-zinc-500 dark:text-zinc-400">
                {projects.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setProfileForm(profile);
                setActiveTab('profile');
              }}
              className={`flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'profile'
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/60 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              <span className="inline-flex items-center gap-2.5">
                <UserCog className="w-4 h-4" />
                <span>Profile &amp; Bio</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('inquiries')}
              className={`flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'inquiries'
                  ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/60 hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              <span className="inline-flex items-center gap-2.5">
                <Inbox className="w-4 h-4" />
                <span>Client Inquiries</span>
              </span>
              {unreadCount > 0 && (
                <span className="font-mono-tabular text-xs font-semibold text-blue-600 dark:text-blue-400">
                  {unreadCount} new
                </span>
              )}
            </button>
          </nav>
        </div>

        <div className="hidden lg:block p-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
          <button
            type="button"
            onClick={() => onToggleTheme(theme === 'dark' ? 'light' : 'dark')}
            className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
              <span>{theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}</span>
            </span>
          </button>

          <button
            type="button"
            onClick={onExitAdmin}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>View Public Portfolio</span>
          </button>

          <button
            type="button"
            onClick={onLockAdmin}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock Admin Session</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar Contract for Dashboard */}
        <header className="h-16 px-6 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 min-w-0">
            <span className="truncate">Admin Studio</span>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-zinc-950 dark:text-zinc-50 truncate">
              {breadcrumbLabel}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {activeTab === 'projects' && (
              <button
                type="button"
                onClick={openCreateModal}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project</span>
              </button>
            )}
            <button
              type="button"
              onClick={onExitAdmin}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Public View</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 max-w-6xl w-full mx-auto space-y-6">
          {/* PROJECTS TAB */}
          {activeTab === 'projects' && (
            <>
              {/* Summary Metrics Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    Total Projects
                  </div>
                  <div className="font-display text-2xl font-bold tabular-nums mt-1">
                    {stats.total}
                  </div>
                </div>
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    Branding
                  </div>
                  <div className="font-display text-2xl font-bold tabular-nums mt-1">
                    {stats.branding}
                  </div>
                </div>
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    Web Development
                  </div>
                  <div className="font-display text-2xl font-bold tabular-nums mt-1">
                    {stats.web}
                  </div>
                </div>
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    IT Solutions
                  </div>
                  <div className="font-display text-2xl font-bold tabular-nums mt-1">
                    {stats.it}
                  </div>
                </div>
              </div>

              {/* Filter & Search Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="inline-flex items-center p-1 rounded-lg bg-zinc-200/60 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-x-auto">
                  {(['All', 'Branding', 'Web Dev', 'IT'] as ProjectFilter[]).map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setProjectFilter(cat)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          projectFilter === cat
                            ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                            : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={projectSearch}
                    onChange={(e) => setProjectSearch(e.target.value)}
                    placeholder="Filter projects..."
                    className="w-full sm:w-64 pl-9 pr-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              {/* High-Density Data Table */}
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
                {filteredProjects.length === 0 ? (
                  <div className="p-12 text-center space-y-3">
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      No projects found.
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Add a new portfolio entry or clear your search filter.
                    </p>
                    <button
                      type="button"
                      onClick={openCreateModal}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add First Project</span>
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-500 dark:text-zinc-400 bg-zinc-50/60 dark:bg-zinc-950/40">
                          <th className="py-3 px-4">Project</th>
                          <th className="py-3 px-4">Category</th>
                          <th className="py-3 px-4">Client</th>
                          <th className="py-3 px-4 text-right">Year</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-sm">
                        {filteredProjects.map((project) => (
                          <tr
                            key={project.id}
                            className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors"
                          >
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-3 min-w-[220px]">
                                <div className="w-12 h-9 rounded-md overflow-hidden border border-zinc-200 dark:border-zinc-800 shrink-0 bg-zinc-100 dark:bg-zinc-950">
                                  <ResilientImage
                                    src={project.imageUrl}
                                    alt={project.title}
                                    fallbackTitle={project.title}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <div className="font-medium text-zinc-950 dark:text-zinc-50 truncate max-w-xs">
                                    {project.title}
                                  </div>
                                  <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate max-w-xs">
                                    {project.tags.join(' · ')}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-xs font-medium text-zinc-700 dark:text-zinc-300 whitespace-nowrap">
                              {project.category}
                            </td>
                            <td className="py-3 px-4 text-xs text-zinc-600 dark:text-zinc-400 whitespace-nowrap">
                              {project.client}
                            </td>
                            <td className="py-3 px-4 text-xs font-mono-tabular text-zinc-600 dark:text-zinc-400 text-right whitespace-nowrap">
                              {project.year}
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              {deleteConfirmId === project.id ? (
                                <div className="inline-flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteProject(project.id)}
                                    className="px-2.5 py-1 text-xs font-medium rounded-md bg-red-600 hover:bg-red-700 text-white"
                                  >
                                    Confirm
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setDeleteConfirmId(null)}
                                    className="px-2.5 py-1 text-xs font-medium rounded-md border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <div className="inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => openEditModal(project)}
                                    aria-label={`Edit ${project.title}`}
                                    className="p-2 rounded-md text-zinc-500 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                                  >
                                    <Edit3 className="w-4 h-4" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setDeleteConfirmId(project.id)}
                                    aria-label={`Delete ${project.title}`}
                                    className="p-2 rounded-md text-zinc-500 hover:text-red-600 dark:text-zinc-400 dark:hover:text-red-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}

          {/* PROFILE & BIO TAB */}
          {activeTab === 'profile' && (
            <div className="max-w-3xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl font-bold tracking-tight">
                    Profile, Headline &amp; Contact Details
                  </h1>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                    Updates saved here persist in browser storage and appear immediately on the public site.
                  </p>
                </div>

                {profileSavedToast && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-medium text-emerald-700 dark:text-emerald-300 shrink-0">
                    <Check className="w-3.5 h-3.5" />
                    <span>Saved to localStorage</span>
                  </div>
                )}
              </div>

              <form
                onSubmit={handleSaveProfileForm}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      Display Name / Wordmark
                    </label>
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, name: e.target.value })
                      }
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      value={profileForm.email}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, email: e.target.value })
                      }
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Hero Specialties Kicker
                  </label>
                  <input
                    type="text"
                    value={profileForm.kicker}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, kicker: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={profileForm.headline}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, headline: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Hero Subheadline
                  </label>
                  <textarea
                    rows={3}
                    value={profileForm.subheadline}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        subheadline: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800">
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                    About Section Heading
                  </label>
                  <input
                    type="text"
                    value={profileForm.aboutHeading}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        aboutHeading: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                    About Bio (Paragraph 1)
                  </label>
                  <textarea
                    rows={3}
                    value={profileForm.aboutBio}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, aboutBio: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                    About Bio (Paragraph 2)
                  </label>
                  <textarea
                    rows={2}
                    value={profileForm.aboutSecondaryBio}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        aboutSecondaryBio: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      Location
                    </label>
                    <input
                      type="text"
                      value={profileForm.location}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          location: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      Availability Status
                    </label>
                    <input
                      type="text"
                      value={profileForm.availability}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          availability: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      GitHub URL
                    </label>
                    <input
                      type="url"
                      value={profileForm.githubUrl}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          githubUrl: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      LinkedIn URL
                    </label>
                    <input
                      type="url"
                      value={profileForm.linkedinUrl}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          linkedinUrl: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      Behance URL
                    </label>
                    <input
                      type="url"
                      value={profileForm.behanceUrl}
                      onChange={(e) =>
                        setProfileForm({
                          ...profileForm,
                          behanceUrl: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
                  {confirmReset ? (
                    <div className="inline-flex items-center gap-2">
                      <span className="text-xs text-red-600 dark:text-red-400 font-medium">
                        Restore all default projects &amp; bio?
                      </span>
                      <button
                        type="button"
                        onClick={handleExecuteReset}
                        className="px-3 py-1.5 text-xs font-medium rounded-md bg-red-600 hover:bg-red-700 text-white"
                      >
                        Yes, Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="px-3 py-1.5 text-xs font-medium rounded-md border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset to Default Data</span>
                    </button>
                  )}

                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                  >
                    Save Profile Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* INQUIRIES TAB */}
          {activeTab === 'inquiries' && (
            <div className="max-w-4xl space-y-6">
              <div>
                <h1 className="font-display text-2xl font-bold tracking-tight">
                  Client Inquiries
                </h1>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                  Messages submitted through the public contact form are stored locally here.
                </p>
              </div>

              {inquiries.length === 0 ? (
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-12 text-center">
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    No client inquiries yet.
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    Submissions from your public Contact section will appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className={`rounded-xl border p-5 transition-colors ${
                        inq.read
                          ? 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900'
                          : 'border-blue-300 dark:border-blue-800 bg-blue-50/40 dark:bg-blue-950/20'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-sm">
                            <span className="font-semibold text-zinc-950 dark:text-zinc-50">
                              {inq.name}
                            </span>
                            <span aria-hidden="true" className="text-zinc-400">
                              ·
                            </span>
                            <a
                              href={`mailto:${inq.email}`}
                              className="text-blue-600 dark:text-blue-400 hover:underline"
                            >
                              {inq.email}
                            </a>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                            <span>{inq.service}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-tabular">
                              {new Date(inq.createdAt).toLocaleDateString()}
                            </span>
                            {!inq.read && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-medium text-blue-600 dark:text-blue-400">
                                  Unread
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleInquiryRead(inq.id)}
                            className="px-3 py-1.5 text-xs font-medium rounded-md border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                          >
                            {inq.read ? 'Mark Unread' : 'Mark Read'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteInquiry(inq.id)}
                            aria-label={`Delete inquiry from ${inq.name}`}
                            className="p-1.5 rounded-md text-zinc-500 hover:text-red-600 dark:text-zinc-400 dark:hover:text-red-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {inq.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Add / Edit Project Modal */}
      {isEditorOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-editor-title"
          onClick={() => setIsEditorOpen(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
              <h2
                id="project-editor-title"
                className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50"
              >
                {draft.id ? 'Edit Project' : 'Add New Project'}
              </h2>
              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                aria-label="Close project editor"
                className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProjectDraft} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Project Title
                  </label>
                  <input
                    type="text"
                    value={draft.title}
                    onChange={(e) => {
                      setDraft({ ...draft, title: e.target.value });
                      if (editorError) setEditorError('');
                    }}
                    placeholder="e.g. Solaris Brand System"
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Category
                  </label>
                  <select
                    value={draft.category}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        category: e.target.value as ProjectCategory,
                      })
                    }
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="Branding">Branding</option>
                    <option value="Web Dev">Web Dev</option>
                    <option value="IT">IT</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Client / Organization
                  </label>
                  <input
                    type="text"
                    value={draft.client}
                    onChange={(e) =>
                      setDraft({ ...draft, client: e.target.value })
                    }
                    placeholder="e.g. Solaris Labs"
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Year
                  </label>
                  <input
                    type="text"
                    value={draft.year}
                    onChange={(e) =>
                      setDraft({ ...draft, year: e.target.value })
                    }
                    placeholder="2026"
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                  Image URL
                </label>
                <input
                  type="text"
                  value={draft.imageUrl}
                  onChange={(e) =>
                    setDraft({ ...draft, imageUrl: e.target.value })
                  }
                  placeholder="/src/assets/images/..."
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />

                {/* Studio Preset Picker */}
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {PRESET_STUDIO_IMAGES.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setDraft({ ...draft, imageUrl: preset.url })}
                      className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
                        draft.imageUrl === preset.url
                          ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                {/* Live Image Preview */}
                <div className="mt-3 aspect-[16/9] max-h-44 w-full rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950">
                  <ResilientImage
                    src={draft.imageUrl}
                    alt={draft.title || 'Project preview'}
                    fallbackTitle={draft.title || 'Image preview'}
                    fallbackCategory={draft.category}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={draft.tagsText}
                    onChange={(e) =>
                      setDraft({ ...draft, tagsText: e.target.value })
                    }
                    placeholder="Logo Design, React, VLAN"
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                    Live Link URL
                  </label>
                  <input
                    type="url"
                    value={draft.liveLink}
                    onChange={(e) =>
                      setDraft({ ...draft, liveLink: e.target.value })
                    }
                    placeholder="https://example.com"
                    className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={draft.description}
                  onChange={(e) => {
                    setDraft({ ...draft, description: e.target.value });
                    if (editorError) setEditorError('');
                  }}
                  placeholder="Describe the design approach, technical architecture, and outcome..."
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {editorError && (
                <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                  {editorError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsEditorOpen(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                >
                  {draft.id ? 'Update Project' : 'Publish Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
