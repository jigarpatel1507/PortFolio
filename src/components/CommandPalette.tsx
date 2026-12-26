import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Code2,
  Copy,
  FileText,
  FolderGit2,
  Github,
  Home,
  Linkedin,
  Mail,
  Moon,
  Search,
  Server,
  Sun,
  User,
} from 'lucide-react';
import { PROJECTS, SITE_CONFIG, type ProjectItem } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';

interface CommandAction {
  id: string;
  label: string;
  group: 'Navigate' | 'Projects' | 'Actions' | 'Social';
  icon: typeof Home;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onOpenResume,
  onSelectProject,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const go = (id: string) => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return [
      { id: 'nav-home', label: 'Go to Home', group: 'Navigate', icon: Home, run: () => go('home') },
      { id: 'nav-about', label: 'Go to About & Engineering DNA', group: 'Navigate', icon: User, run: () => go('about') },
      { id: 'nav-skills', label: 'Go to Tech Stack', group: 'Navigate', icon: Code2, run: () => go('skills') },
      { id: 'nav-exp', label: 'Go to Experience Timeline', group: 'Navigate', icon: Briefcase, run: () => go('experience') },
      { id: 'nav-proj', label: 'Go to Projects', group: 'Navigate', icon: FolderGit2, run: () => go('projects') },
      { id: 'nav-api', label: 'Go to Interactive API Inspector', group: 'Navigate', icon: Server, run: () => go('api') },
      { id: 'nav-contact', label: 'Go to Contact', group: 'Navigate', icon: Mail, run: () => go('contact') },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        label: `Inspect Case Study: ${p.title}`,
        group: 'Projects' as const,
        icon: FolderGit2,
        run: () => {
          onClose();
          onSelectProject(p);
        },
      })),
      {
        id: 'act-resume',
        label: 'Preview / Download Resume',
        group: 'Actions',
        icon: FileText,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'act-email',
        label: `Copy Email (${SITE_CONFIG.email})`,
        group: 'Actions',
        icon: Copy,
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'act-theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        group: 'Actions',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'soc-gh',
        label: `Open GitHub (@${SITE_CONFIG.githubUsername})`,
        group: 'Social',
        icon: Github,
        run: () => {
          window.open(SITE_CONFIG.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'soc-gh-2',
        label: `Open GitHub (@${SITE_CONFIG.secondaryGithubUsername})`,
        group: 'Social',
        icon: Github,
        run: () => {
          window.open(SITE_CONFIG.secondaryGithubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'soc-li',
        label: 'Open LinkedIn Profile',
        group: 'Social',
        icon: Linkedin,
        run: () => {
          window.open(SITE_CONFIG.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];
  }, [onClose, onCopyEmail, onOpenResume, onSelectProject, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      setQuery('');
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, onClose, open, selectedIndex]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[120] flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-color)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--accent)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, or actions..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none"
              />
              <kbd className="rounded border border-[var(--border-color)] bg-[var(--bg-tertiary)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
                  No matching commands for “{query}”.
                </p>
              ) : (
                filtered.map((action, idx) => {
                  const Icon = action.icon;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={action.run}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                        active
                          ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          className={`h-4 w-4 ${active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'}`}
                        />
                        <span className="font-medium">{action.label}</span>
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                          {action.group}
                        </span>
                        {active && <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)]" />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2 font-mono text-[10px] text-[var(--text-muted)]">
              <span>↑↓ navigate · ↵ select</span>
              <span>⌘K / Ctrl+K anytime</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
