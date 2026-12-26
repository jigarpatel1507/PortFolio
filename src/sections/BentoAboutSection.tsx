import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { ENGINEERING_PRINCIPLES, SITE_CONFIG } from '../data/portfolio';
import { SpotlightCard } from '../components/SpotlightCard';

interface GitHubSummary {
  public_repos: number;
}

const PRINCIPLE_ICONS = [Layers, Cpu, Database, Sparkles];

function useIstClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime('IST (UTC+5:30)');
      }
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return time;
}

export function BentoAboutSection() {
  const istTime = useIstClock();
  const [primaryGh, setPrimaryGh] = useState<GitHubSummary | null>(null);
  const [secondaryGh, setSecondaryGh] = useState<GitHubSummary | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch(`https://api.github.com/users/${SITE_CONFIG.githubUsername}`)
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null),
      fetch(`https://api.github.com/users/${SITE_CONFIG.secondaryGithubUsername}`)
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null),
    ]).then(([p1, p2]) => {
      if (!active) return;
      if (p1 && typeof p1.public_repos === 'number') setPrimaryGh({ public_repos: p1.public_repos });
      if (p2 && typeof p2.public_repos === 'number') setSecondaryGh({ public_repos: p2.public_repos });
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="about" className="section-shell">
      <div className="container-wide">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mono-label">Quick Summary</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            What I <span className="text-gradient">Build &amp; Deliver</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Turning business ideas into reliable, easy-to-use web applications — from screen design to backend logic and databases.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="grid gap-4 md:grid-cols-12"
        >
          {/* Main Bio Card */}
          <SpotlightCard className="p-6 sm:p-8 md:col-span-7">
            <span className="mono-label">In Plain English</span>
            <h3 className="mt-2 text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              Complete Web Apps — From User Screen to Database
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              {SITE_CONFIG.aboutLead}
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {SITE_CONFIG.aboutPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                  <span className="leading-snug">{point}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>

          {/* Right stacked Bento cards */}
          <div className="grid gap-4 md:col-span-5">
            {/* Progression Card */}
            <SpotlightCard className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="mono-label flex items-center gap-1.5 text-[var(--accent-emerald)]">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Career Progression
                </span>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                  Intern → Full-Time
                </span>
              </div>
              <p className="mt-3 text-lg font-extrabold text-[var(--text-primary)]">
                {SITE_CONFIG.currentRole}
              </p>
              <p className="text-sm font-semibold text-[var(--accent)]">
                {SITE_CONFIG.currentCompany}
              </p>
              <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                {SITE_CONFIG.experienceSpan}
              </p>
            </SpotlightCard>

            {/* Clock + GitHub split */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <SpotlightCard className="p-5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  <Clock className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Local Time
                </div>
                <p className="mt-3 font-mono text-base font-bold text-[var(--text-primary)] sm:text-lg">
                  {istTime || '--:-- IST'}
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">India · IST</p>
              </SpotlightCard>

              <SpotlightCard className="p-5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  <Github className="h-3.5 w-3.5 text-[var(--text-primary)]" />
                  GitHub Profiles
                </div>
                <div className="mt-2.5 space-y-1.5">
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring flex items-center justify-between gap-1 rounded-md text-xs font-semibold text-[var(--text-primary)] transition hover:text-[var(--accent)]"
                  >
                    <span className="truncate">@{SITE_CONFIG.githubUsername}</span>
                    <span className="flex shrink-0 items-center gap-1 font-mono text-[10px] text-[var(--text-muted)]">
                      {primaryGh ? `${primaryGh.public_repos}` : ''}
                      <ExternalLink className="h-3 w-3" />
                    </span>
                  </a>
                  <a
                    href={SITE_CONFIG.secondaryGithubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring flex items-center justify-between gap-1 rounded-md text-xs font-semibold text-[var(--text-primary)] transition hover:text-[var(--accent)]"
                  >
                    <span className="truncate">@{SITE_CONFIG.secondaryGithubUsername}</span>
                    <span className="flex shrink-0 items-center gap-1 font-mono text-[10px] text-[var(--text-muted)]">
                      {secondaryGh ? `${secondaryGh.public_repos}` : ''}
                      <ExternalLink className="h-3 w-3" />
                    </span>
                  </a>
                </div>
              </SpotlightCard>
            </div>
          </div>

          {/* 4 Engineering Principle cards */}
          {ENGINEERING_PRINCIPLES.map((item, idx) => {
            const Icon = PRINCIPLE_ICONS[idx];
            return (
              <SpotlightCard key={item.title} className="p-5 md:col-span-6 lg:col-span-3">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-tertiary)] text-[var(--accent)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="text-sm font-bold text-[var(--text-primary)]">{item.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </SpotlightCard>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
