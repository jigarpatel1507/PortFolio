import { useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Code2, Copy, Terminal, User } from 'lucide-react';
import { EXPERIENCES, PROJECTS, SITE_CONFIG } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';

type TabKey = 'profile' | 'code' | 'terminal';

interface TerminalEntry {
  id: number;
  command: string;
  lines: string[];
}

interface HeroWorkbenchProps {
  theme: Theme;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
}

const DEVELOPER_SNIPPET = `const jigarPatel = {
  role: "Full Stack Developer",
  company: "DEV Information Technology",
  progression: "Intern -> Full-Time",
  frontend: ["React.js", "Next.js", "TypeScript", "RTK Query"],
  backend: ["Node.js", "Python", "Spring Boot", "gRPC"],
  databases: ["MySQL", "PostgreSQL", "SQL Views", "MongoDB"],
  aiWorkflow: "Claude (Anthropic)",
  github: ["jigarpatel1507", "jigardevit1009"],
  openToOpportunities: true,
} as const;`;

const INITIAL_TERMINAL: TerminalEntry[] = [
  {
    id: 0,
    command: 'whoami',
    lines: [
      `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`,
      `${SITE_CONFIG.currentRole} @ ${SITE_CONFIG.currentCompany} (${SITE_CONFIG.experienceSpan})`,
      'Type "help" to explore interactive commands.',
    ],
  },
];

export function HeroWorkbench({ theme, onToggleTheme, onCopyEmail }: HeroWorkbenchProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('profile');
  const [copied, setCopied] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>(INITIAL_TERMINAL);
  const termEndRef = useRef<HTMLDivElement>(null);

  const tabs: { key: TabKey; label: string; icon: typeof User }[] = [
    { key: 'profile', label: 'Profile', icon: User },
    { key: 'code', label: 'developer.ts', icon: Code2 },
    { key: 'terminal', label: 'Terminal', icon: Terminal },
  ];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    let lines: string[] = [];

    switch (cmd) {
      case 'help':
        lines = [
          'Available commands:',
          '  whoami      - Developer summary',
          '  skills      - Core full-stack tech stack',
          '  projects    - Featured applications',
          '  experience  - Career timeline',
          '  contact     - Copy email & show links',
          '  theme       - Toggle dark / light mode',
          '  clear       - Clear terminal output',
        ];
        break;
      case 'whoami':
        lines = [
          `${SITE_CONFIG.name} · ${SITE_CONFIG.role}`,
          `Currently: ${SITE_CONFIG.currentRole} at ${SITE_CONFIG.currentCompany}`,
          `Stack: ${SITE_CONFIG.roleSubtitle}`,
        ];
        break;
      case 'skills':
        lines = [
          'Frontend : React.js, Next.js, TypeScript, Redux Toolkit, RTK Query, Tailwind, shadcn/ui',
          'Backend  : Node.js, Express.js, Python, Spring Boot, gRPC, Socket.io, RabbitMQ',
          'Database : MySQL, PostgreSQL, SQL Views, Stored Procedures, Triggers, Prisma, MongoDB',
          'AI Tools : Claude (Anthropic) — architecture, dev acceleration, debugging & docs',
        ];
        break;
      case 'projects':
        lines = PROJECTS.map((p) =>
          p.githubAccount
            ? `• ${p.title} [${p.category}] (@${p.githubAccount})`
            : `• ${p.title} [${p.category}] (Private)`
        );
        lines.push('Tip: scroll to #projects to inspect architecture flows & live demo.');
        break;
      case 'experience':
        lines = EXPERIENCES.map((e) => `• ${e.period} | ${e.role} @ ${e.company}`);
        break;
      case 'contact':
        onCopyEmail();
        lines = [
          `Email     : ${SITE_CONFIG.email} (copied!)`,
          `GitHub #1 : ${SITE_CONFIG.githubUrl}`,
          `GitHub #2 : ${SITE_CONFIG.secondaryGithubUrl}`,
          `LinkedIn  : ${SITE_CONFIG.linkedinUrl}`,
        ];
        break;
      case 'theme':
        onToggleTheme();
        lines = [`Switched theme to ${theme === 'dark' ? 'light' : 'dark'} mode.`];
        break;
      default:
        lines = [`Command not found: "${cmd}". Type "help" for available commands.`];
    }

    setHistory((prev) => [...prev, { id: Date.now() + Math.random(), command: raw, lines }]);
    setTimeout(() => termEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 40);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div className="surface-card mx-auto w-full max-w-[440px] overflow-hidden rounded-2xl border-[var(--border-color)]">
      {/* Window chrome + tabs */}
      <div className="flex items-center justify-center gap-2 border-b border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-2.5 sm:justify-between">
        <div className="hidden items-center gap-1.5 pl-1 sm:flex" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
        </div>

        <div className="flex w-full items-center justify-between gap-1 rounded-lg bg-[var(--bg-primary)] p-0.5 sm:w-auto sm:justify-start" role="tablist" aria-label="Developer workbench views">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                className={`focus-ring relative flex flex-1 items-center justify-center gap-1.5 rounded-md px-2 py-1.5 font-mono text-[10.5px] font-medium transition-colors sm:flex-none sm:px-2.5 sm:py-1 sm:text-[11px] ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="workbench-tab-bg"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    className="absolute inset-0 -z-0 rounded-md border border-[var(--border-strong)] bg-[var(--bg-tertiary)]"
                  />
                )}
                <Icon className="relative z-10 h-3 w-3" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab panels */}
      <div className="relative min-h-[390px] bg-[var(--bg-primary)]">
        <AnimatePresence mode="wait">
          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="p-4"
            >
              <div className="relative overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-tertiary)]">
                <img
                  src={`${import.meta.env.BASE_URL}images/profile.jpg`}
                  alt="Jigar Patel — Full Stack Developer"
                  className="aspect-[4/4.35] w-full object-cover object-top"
                  loading="eager"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-white">{SITE_CONFIG.currentRole}</p>
                      <p className="font-mono text-[11px] text-sky-300">{SITE_CONFIG.currentCompany}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-300 backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Active
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Tenure</p>
                  <p className="mt-0.5 text-xs font-bold text-[var(--text-primary)]">{SITE_CONFIG.experienceSpan}</p>
                </div>
                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">Growth</p>
                  <p className="mt-0.5 text-xs font-bold text-[var(--accent-emerald)]">Intern → Full-Time</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'code' && (
            <motion.div
              key="code"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex h-[430px] flex-col bg-[#0b1120] p-4 font-mono text-[12px] leading-relaxed text-slate-200"
            >
              <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-[11px] text-slate-400">src/config/developer.ts</span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/70 px-2 py-1 text-[10px] text-slate-200 transition hover:border-sky-400 hover:text-sky-300"
                >
                  {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="flex-1 overflow-x-auto whitespace-pre text-[11.5px] leading-6">
                <code>
                  <span className="text-violet-400">const</span>{' '}
                  <span className="text-sky-300">jigarPatel</span>{' '}
                  <span className="text-slate-400">=</span>{' '}
                  <span className="text-slate-300">{'{'}</span>
                  {'\n  '}
                  <span className="text-cyan-300">role</span>: <span className="text-emerald-300">"Full Stack Developer"</span>,
                  {'\n  '}
                  <span className="text-cyan-300">company</span>: <span className="text-emerald-300">"DEV Information Technology"</span>,
                  {'\n  '}
                  <span className="text-cyan-300">progression</span>: <span className="text-emerald-300">"Intern -&gt; Full-Time"</span>,
                  {'\n  '}
                  <span className="text-cyan-300">frontend</span>: [
                  <span className="text-emerald-300">"React"</span>, <span className="text-emerald-300">"Next.js"</span>,
                  <span className="text-emerald-300">"TS"</span>, <span className="text-emerald-300">"RTK"</span>],
                  {'\n  '}
                  <span className="text-cyan-300">backend</span>: [
                  <span className="text-emerald-300">"Node"</span>, <span className="text-emerald-300">"Python"</span>,
                  <span className="text-emerald-300">"gRPC"</span>, <span className="text-emerald-300">"Spring"</span>],
                  {'\n  '}
                  <span className="text-cyan-300">databases</span>: [
                  <span className="text-emerald-300">"MySQL"</span>, <span className="text-emerald-300">"PostgreSQL"</span>,
                  <span className="text-emerald-300">"Views"</span>],
                  {'\n  '}
                  <span className="text-cyan-300">aiWorkflow</span>: <span className="text-emerald-300">"Claude (Anthropic)"</span>,
                  {'\n  '}
                  <span className="text-cyan-300">github</span>: [
                  <span className="text-emerald-300">"jigarpatel1507"</span>, <span className="text-emerald-300">"jigardevit1009"</span>],
                  {'\n  '}
                  <span className="text-cyan-300">openToOpportunities</span>: <span className="text-amber-300">true</span>,
                  {'\n'}
                  <span className="text-slate-300">{'}'}</span> <span className="text-violet-400">as const</span>;
                </code>
              </pre>
              <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-2 text-[10px] text-slate-500">
                <span>TypeScript 5.x · strict</span>
                <span className="text-emerald-400">● 0 errors</span>
              </div>
            </motion.div>
          )}

          {activeTab === 'terminal' && (
            <motion.div
              key="terminal"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex h-[430px] flex-col bg-[#0b1120] p-4 font-mono text-[11.5px] text-slate-200"
            >
              <div className="mb-2 flex flex-wrap gap-1.5 border-b border-slate-800 pb-2">
                {['help', 'skills', 'projects', 'contact', 'theme'].map((quick) => (
                  <button
                    key={quick}
                    type="button"
                    onClick={() => runCommand(quick)}
                    className="rounded border border-slate-700 bg-slate-800/70 px-2 py-0.5 text-[10px] text-sky-300 transition hover:border-sky-400 hover:bg-slate-800"
                  >
                    {quick}
                  </button>
                ))}
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto pr-1">
                {history.map((entry) => (
                  <div key={entry.id}>
                    <p className="text-slate-400">
                      <span className="text-emerald-400">jigar@portfolio</span>
                      <span className="text-slate-500">:~$</span>{' '}
                      <span className="text-white">{entry.command}</span>
                    </p>
                    <div className="mt-1 space-y-0.5 pl-1 text-slate-300">
                      {entry.lines.map((line, i) => (
                        <p key={i} className="whitespace-pre-wrap break-words leading-relaxed">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
                <div ref={termEndRef} />
              </div>

              <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-2 border-t border-slate-800 pt-2.5">
                <span className="text-emerald-400">$</span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder='Type "help" and press Enter...'
                  aria-label="Interactive portfolio terminal command"
                  className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none"
                />
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
