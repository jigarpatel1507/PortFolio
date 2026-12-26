import { motion } from 'framer-motion';
import { ArrowRight, Command, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { HERO_CORE_STACK, SITE_CONFIG } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';
import { HeroWorkbench } from '../components/HeroWorkbench';
import { TechIcon } from '../components/TechIcon';

interface HeroSectionProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onOpenCommandPalette: () => void;
  onCopyEmail: () => void;
}

export function HeroSection({
  theme,
  onToggleTheme,
  onOpenResume,
  onOpenCommandPalette,
  onCopyEmail,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32"
    >
      {/* Subtle architectural dot matrix + ambient glow */}
      <div className="dot-matrix-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[10%] h-[420px] w-[420px] rounded-full bg-sky-500/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[4%] h-[360px] w-[360px] rounded-full bg-emerald-500/10 blur-[120px]"
      />

      <div className="container-wide relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Positioning & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-center lg:col-span-7 lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{SITE_CONFIG.availability}</span>
            </div>

            <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Hi, I'm
            </p>

            <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-6xl">
              {SITE_CONFIG.name}
            </h1>

            <p className="mt-3 text-xl font-bold sm:text-2xl">
              <span className="text-gradient">{SITE_CONFIG.role}</span>
              <span className="ml-2 hidden font-mono text-xs font-medium text-[var(--text-muted)] sm:inline">
                / {SITE_CONFIG.currentCompany}
              </span>
            </p>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:mx-0">
              {SITE_CONFIG.heroSummary}
            </p>

            {/* Core Stack Strip */}
            <div className="mt-7">
              <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Core Production Stack
              </p>
              <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
                {HERO_CORE_STACK.map((item) => (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                  >
                    <TechIcon id={item.tech} className="h-3.5 w-3.5" />
                    {item.name}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href="#projects"
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-slate-950 shadow-glow transition hover:bg-[var(--accent-hover)]"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="focus-ring inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] px-5 py-3 text-sm font-bold text-[var(--text-primary)] transition hover:border-[var(--border-strong)] hover:text-[var(--accent)]"
              >
                <FileText className="h-4 w-4" />
                Resume
              </button>

              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="focus-ring hidden items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-3 font-mono text-xs text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:inline-flex"
              >
                <Command className="h-3.5 w-3.5" />
                <span>Ctrl+K</span>
              </button>
            </div>

            {/* Social Row */}
            <div className="mt-7 flex items-center justify-center gap-3 lg:justify-start">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Connect:
              </span>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--accent)]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--accent)]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onCopyEmail}
                aria-label="Copy email address"
                className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--accent)]"
              >
                <Mail className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Right column: Signature Interactive Workbench */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <HeroWorkbench
              theme={theme}
              onToggleTheme={onToggleTheme}
              onCopyEmail={onCopyEmail}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
