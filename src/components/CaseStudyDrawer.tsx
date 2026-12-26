import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Database,
  ExternalLink,
  Github,
  Layers,
  Lock,
  Monitor,
  Server,
  ShieldCheck,
  Workflow,
  X,
} from 'lucide-react';
import type { ArchitectureNode, ProjectItem } from '../data/portfolio';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const LAYER_ICON: Record<ArchitectureNode['layer'], typeof Monitor> = {
  Client: Monitor,
  State: Layers,
  API: Server,
  Queue: Workflow,
  Security: ShieldCheck,
  Database: Database,
};

const METHOD_COLOR: Record<string, string> = {
  GET: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
  POST: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  PUT: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
  PATCH: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  DELETE: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
  RPC: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
};

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  useEffect(() => {
    if (project) {
      setSelectedNodeId(project.architecture[0]?.id ?? null);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, project]);

  const activeNode =
    project?.architecture.find((n) => n.id === selectedNodeId) ?? project?.architecture[0] ?? null;

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[115] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-[var(--border-color)] bg-[var(--bg-secondary)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-color)] bg-[var(--bg-primary)] px-6 py-5">
              <div>
                <span className="mono-label">Case Study · {project.category}</span>
                <h2
                  id="case-study-title"
                  className="mt-1 text-2xl font-extrabold tracking-tight text-[var(--text-primary)]"
                >
                  {project.title}
                </h2>
                <p className="mt-0.5 text-sm text-[var(--text-secondary)]">{project.tagline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="focus-ring flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
              {/* Overview */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Problem Statement
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    My Role
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.role}
                  </p>
                </div>
              </div>

              {/* Interactive System Architecture Flow */}
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                    Interactive System Architecture
                  </h3>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    Click any layer to inspect
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {project.architecture.map((node, idx) => {
                    const Icon = LAYER_ICON[node.layer];
                    const active = activeNode?.id === node.id;
                    return (
                      <div key={node.id} className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedNodeId(node.id)}
                          className={`focus-ring flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-xs font-semibold transition ${
                            active
                              ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)] shadow-glow'
                              : 'border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>{node.layer}</span>
                        </button>
                        {idx < project.architecture.length - 1 && (
                          <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                        )}
                      </div>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {activeNode && (
                    <motion.div
                      key={activeNode.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="mt-4 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-[var(--text-primary)]">
                          {activeNode.title}
                        </h4>
                        <span className="rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent)]">
                          {activeNode.tech}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {activeNode.description}
                      </p>
                      <ul className="mt-3 space-y-1.5">
                        {activeNode.details.map((d) => (
                          <li key={d} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-emerald)]" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Representative REST Endpoints */}
              <div>
                <h3 className="mb-3 text-sm font-bold text-[var(--text-primary)]">
                  Core API Surface (Design Overview)
                </h3>
                <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[#0b1120]">
                  {project.sampleEndpoints.map((ep, i) => (
                    <div
                      key={ep.path}
                      className={`flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 font-mono text-[11.5px] ${
                        i !== project.sampleEndpoints.length - 1 ? 'border-b border-slate-800' : ''
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`inline-flex min-w-[52px] shrink-0 justify-center rounded border px-1.5 py-0.5 text-[10px] font-bold ${
                            METHOD_COLOR[ep.method] ?? ''
                          }`}
                        >
                          {ep.method}
                        </span>
                        <span className="break-all text-slate-100">{ep.path}</span>
                      </div>
                      <span className="text-[11px] text-slate-400">{ep.note}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div>
                <h3 className="mb-3 text-sm font-bold text-[var(--text-primary)]">
                  Key Engineering Highlights
                </h3>
                <ul className="space-y-2.5">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-color)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-color)] bg-[var(--bg-primary)] px-6 py-4">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-[var(--accent-hover)]"
                  >
                    <Github className="h-4 w-4" />
                    View Code{project.githubAccount ? ` (@${project.githubAccount})` : ''}
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3.5 py-2 font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
                    <Lock className="h-3.5 w-3.5" />
                    Private / Production System
                  </span>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-400 transition hover:bg-emerald-500/20"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="focus-ring rounded-full border border-[var(--border-color)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
              >
                Close Drawer
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
