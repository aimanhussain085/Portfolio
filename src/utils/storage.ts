import {
  DEFAULT_INQUIRIES,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
} from '../data/defaultData';
import {
  ContactInquiry,
  ProfileData,
  ProjectItem,
  ThemeMode,
} from '../types/portfolio';

const KEYS = {
  PROJECTS: 'aiman_projects_v1',
  PROFILE: 'aiman_profile_v1',
  INQUIRIES: 'aiman_inquiries_v1',
  THEME: 'aiman_theme_v1',
  ADMIN_AUTH: 'aiman_admin_session_v1',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadProjects(): ProjectItem[] {
  return safeRead<ProjectItem[]>(KEYS.PROJECTS, DEFAULT_PROJECTS);
}

export function saveProjects(projects: ProjectItem[]): void {
  safeWrite(KEYS.PROJECTS, projects);
}

export function loadProfile(): ProfileData {
  return safeRead<ProfileData>(KEYS.PROFILE, DEFAULT_PROFILE);
}

export function saveProfile(profile: ProfileData): void {
  safeWrite(KEYS.PROFILE, profile);
}

export function loadInquiries(): ContactInquiry[] {
  return safeRead<ContactInquiry[]>(KEYS.INQUIRIES, DEFAULT_INQUIRIES);
}

export function saveInquiries(inquiries: ContactInquiry[]): void {
  safeWrite(KEYS.INQUIRIES, inquiries);
}

export function loadTheme(): ThemeMode {
  try {
    const raw = window.localStorage.getItem(KEYS.THEME);
    if (raw === 'dark' || raw === 'light') return raw;
    if (
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
      return 'dark';
    }
  } catch {
    // Ignore
  }
  return 'light';
}

export function saveTheme(theme: ThemeMode): void {
  try {
    window.localStorage.setItem(KEYS.THEME, theme);
  } catch {
    // Ignore
  }
}

export function loadAdminSession(): boolean {
  try {
    return window.sessionStorage.getItem(KEYS.ADMIN_AUTH) === 'true';
  } catch {
    return false;
  }
}

export function saveAdminSession(authenticated: boolean): void {
  try {
    if (authenticated) {
      window.sessionStorage.setItem(KEYS.ADMIN_AUTH, 'true');
    } else {
      window.sessionStorage.removeItem(KEYS.ADMIN_AUTH);
    }
  } catch {
    // Ignore
  }
}

export function resetAllPortfolioData(): {
  projects: ProjectItem[];
  profile: ProfileData;
  inquiries: ContactInquiry[];
} {
  saveProjects(DEFAULT_PROJECTS);
  saveProfile(DEFAULT_PROFILE);
  saveInquiries(DEFAULT_INQUIRIES);
  return {
    projects: DEFAULT_PROJECTS,
    profile: DEFAULT_PROFILE,
    inquiries: DEFAULT_INQUIRIES,
  };
}
