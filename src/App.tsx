/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminPasscodeModal } from './components/AdminPasscodeModal';
import { PublicPortfolio } from './components/PublicPortfolio';
import {
  ContactInquiry,
  ProfileData,
  ProjectItem,
  ThemeMode,
} from './types/portfolio';
import {
  loadAdminSession,
  loadInquiries,
  loadProfile,
  loadProjects,
  loadTheme,
  resetAllPortfolioData,
  saveAdminSession,
  saveInquiries,
  saveProfile,
  saveProjects,
  saveTheme,
} from './utils/storage';

export default function App() {
  const [projects, setProjects] = useState<ProjectItem[]>(() => loadProjects());
  const [profile, setProfile] = useState<ProfileData>(() => loadProfile());
  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() => loadInquiries());
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() =>
    loadAdminSession()
  );
  const [viewMode, setViewMode] = useState<'public' | 'admin'>('public');
  const [passcodeModalOpen, setPasscodeModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  const handleSaveProjects = (next: ProjectItem[]) => {
    setProjects(next);
    saveProjects(next);
  };

  const handleSaveProfile = (next: ProfileData) => {
    setProfile(next);
    saveProfile(next);
  };

  const handleSaveInquiries = (next: ContactInquiry[]) => {
    setInquiries(next);
    saveInquiries(next);
  };

  const handleSubmitInquiry = (
    payload: Omit<ContactInquiry, 'id' | 'createdAt' | 'read'>
  ) => {
    const newInquiry: ContactInquiry = {
      ...payload,
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      read: false,
    };
    const next = [newInquiry, ...inquiries];
    handleSaveInquiries(next);
  };

  const handleOpenAdmin = () => {
    if (isAdminAuthenticated) {
      setViewMode('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setPasscodeModalOpen(true);
    }
  };

  const handleUnlockAdmin = () => {
    setIsAdminAuthenticated(true);
    saveAdminSession(true);
    setPasscodeModalOpen(false);
    setViewMode('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLockAdmin = () => {
    setIsAdminAuthenticated(false);
    saveAdminSession(false);
    setViewMode('public');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetDefaults = () => {
    const restored = resetAllPortfolioData();
    setProjects(restored.projects);
    setProfile(restored.profile);
    setInquiries(restored.inquiries);
  };

  return (
    <>
      {viewMode === 'admin' && isAdminAuthenticated ? (
        <AdminDashboard
          profile={profile}
          projects={projects}
          inquiries={inquiries}
          theme={theme}
          onToggleTheme={setTheme}
          onExitAdmin={() => {
            setViewMode('public');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onLockAdmin={handleLockAdmin}
          onSaveProjects={handleSaveProjects}
          onSaveProfile={handleSaveProfile}
          onSaveInquiries={handleSaveInquiries}
          onResetDefaults={handleResetDefaults}
        />
      ) : (
        <PublicPortfolio
          profile={profile}
          projects={projects}
          theme={theme}
          onToggleTheme={setTheme}
          onOpenAdmin={handleOpenAdmin}
          onSubmitInquiry={handleSubmitInquiry}
        />
      )}

      <AdminPasscodeModal
        isOpen={passcodeModalOpen}
        onClose={() => setPasscodeModalOpen(false)}
        onUnlock={handleUnlockAdmin}
      />
    </>
  );
}
