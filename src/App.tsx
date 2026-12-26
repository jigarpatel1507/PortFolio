import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { SITE_CONFIG, type ProjectItem } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { ApiInspector } from './components/ApiInspector';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ResumeModal } from './components/ResumeModal';
import { ScrollProgress } from './components/ScrollProgress';
import { Toast, type ToastMessage } from './components/Toast';
import { BentoAboutSection } from './sections/BentoAboutSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';

const SECTION_IDS = ['home', 'about', 'skills', 'experience', 'projects', 'api', 'contact'];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { activeId, selectSection } = useActiveSection(SECTION_IDS);

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const notify = useCallback((text: string, tone: 'success' | 'info' = 'success') => {
    setToast({ id: Date.now(), text, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      notify(`Email copied: ${SITE_CONFIG.email}`);
    } catch {
      notify(SITE_CONFIG.email, 'info');
    }
  }, [notify]);

  const handleToggleTheme = useCallback(() => {
    toggleTheme();
    notify(`Switched to ${theme === 'dark' ? 'light' : 'dark'} mode`, 'info');
  }, [notify, theme, toggleTheme]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <ScrollProgress />

        <Navbar
          activeId={activeId}
          onSelectSection={selectSection}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenCommandPalette={() => setPaletteOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main>
          <HeroSection
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onOpenResume={() => setResumeOpen(true)}
            onOpenCommandPalette={() => setPaletteOpen(true)}
            onCopyEmail={handleCopyEmail}
          />
          <BentoAboutSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection onInspectProject={setActiveProject} />
          <ApiInspector />
          <EducationSection />
          <ContactSection
            onOpenResume={() => setResumeOpen(true)}
            onCopyEmail={handleCopyEmail}
            onNotify={notify}
          />
        </main>

        <Footer />

        {/* Interactive overlays */}
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenResume={() => setResumeOpen(true)}
          onSelectProject={setActiveProject}
          onCopyEmail={handleCopyEmail}
        />

        <CaseStudyDrawer
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />

        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />

        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </div>
    </MotionConfig>
  );
}
