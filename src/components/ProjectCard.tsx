import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Layers, Lock } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onInspect: (project: ProjectItem) => void;
}

function KanbanPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0b1120] p-3 font-sans text-slate-200 sm:p-4">
      <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="h-2 w-2 shrink-0 rounded-full bg-rose-500/80" />
          <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500/80" />
          <span className="ml-1.5 truncate font-mono text-[9.5px] text-slate-400 sm:text-[10px]">tasktrack / board</span>
        </div>
        <span className="shrink-0 rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-emerald-300 sm:text-[9px]">
          Socket.io · AMQP
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[9px] font-semibold uppercase text-rose-300">Queue</span>
            <span className="text-[9px] text-slate-500">202</span>
          </div>
          <div className="space-y-1.5">
            <div className="rounded border border-slate-800 bg-slate-950/70 p-1.5">
              <div className="h-1.5 w-3/4 rounded bg-slate-300/80" />
              <div className="mt-1 flex gap-1">
                <span className="h-1 w-6 rounded bg-orange-400/80" />
                <span className="h-1 w-4 rounded bg-slate-600" />
              </div>
            </div>
            <div className="rounded border border-slate-800 bg-slate-950/70 p-1.5">
              <div className="h-1.5 w-2/3 rounded bg-slate-400/80" />
              <div className="mt-1 h-1 w-5 rounded bg-amber-400/70" />
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-sky-500/30 bg-sky-950/20 p-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[9px] font-semibold uppercase text-sky-300">Live</span>
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
          </div>
          <div className="rounded border border-sky-500/40 bg-slate-950/80 p-1.5">
            <div className="h-1.5 w-5/6 rounded bg-sky-200/90" />
            <div className="mt-1.5 h-1 w-full rounded bg-slate-700">
              <div className="h-1 w-2/3 rounded bg-sky-400" />
            </div>
            <div className="mt-1.5 flex items-center justify-between">
              <span className="font-mono text-[8px] text-sky-300">RTK</span>
              <span className="font-mono text-[8px] text-emerald-300">WS</span>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[9px] font-semibold uppercase text-emerald-300">Synced</span>
            <span className="text-[9px] text-emerald-500">PG</span>
          </div>
          <div className="space-y-1.5">
            <div className="rounded border border-emerald-500/20 bg-emerald-950/25 p-1.5">
              <div className="h-1.5 w-4/5 rounded bg-emerald-200/75" />
              <div className="mt-1 h-1 w-1/3 rounded bg-emerald-400/70" />
            </div>
            <div className="rounded border border-emerald-500/20 bg-emerald-950/25 p-1.5">
              <div className="h-1.5 w-3/5 rounded bg-emerald-200/65" />
              <div className="mt-1 h-1 w-1/4 rounded bg-emerald-400/60" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PythonPocPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-center bg-[#0b1120] p-3 font-mono text-[9.5px] leading-relaxed text-slate-300 sm:p-4 sm:text-[10px]">
      <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <span className="truncate text-sky-300">app/main.py</span>
        <span className="shrink-0 rounded bg-amber-500/15 px-1.5 py-0.5 text-[8.5px] font-semibold text-amber-300 sm:text-[9px]">
          Zero Framework
        </span>
      </div>
      <div className="space-y-1 text-[9.5px] sm:text-[10.5px]">
        <p className="truncate"><span className="text-slate-500">├──</span> <span className="text-sky-300">core/</span> <span className="text-slate-500">router · req · res</span></p>
        <p className="truncate"><span className="text-slate-500">├──</span> <span className="text-emerald-300">controllers/</span> <span className="text-slate-500">HTTP layer</span></p>
        <p className="truncate"><span className="text-slate-500">├──</span> <span className="text-violet-300">services/</span> <span className="text-slate-500">business rules</span></p>
        <p className="truncate"><span className="text-slate-500">├──</span> <span className="text-amber-300">validators/</span> <span className="text-slate-500">input guards</span></p>
        <p className="truncate"><span className="text-slate-500">├──</span> <span className="text-cyan-300">database/</span> <span className="text-slate-500">psycopg pool · tx</span></p>
        <p className="truncate"><span className="text-slate-500">└──</span> <span className="text-rose-300">tests/</span> <span className="text-slate-500">unit &amp; integration</span></p>
      </div>
    </div>
  );
}

function GrpcPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0b1120] p-4 font-mono text-[10px] text-slate-300">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <span className="text-cyan-300">proto/user.proto</span>
        <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-cyan-300">
          HTTP/2 · Binary
        </span>
      </div>
      <div className="my-auto grid grid-cols-3 items-center gap-2 py-2 text-center">
        <div className="rounded-lg border border-sky-500/30 bg-sky-950/25 px-2 py-2.5">
          <p className="font-bold text-sky-300">order-svc</p>
          <p className="mt-0.5 text-[8.5px] text-slate-400">Client :50052</p>
        </div>
        <div className="space-y-1 text-[8.5px] text-emerald-300">
          <p>── Unary ──▶</p>
          <p>◀═ Stream ═▶</p>
          <p className="text-amber-300">Bearer Auth</p>
        </div>
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/25 px-2 py-2.5">
          <p className="font-bold text-emerald-300">user-svc</p>
          <p className="mt-0.5 text-[8.5px] text-slate-400">Server :50051</p>
        </div>
      </div>
      <div className="flex justify-between border-t border-slate-800 pt-2 text-[9px] text-slate-500">
        <span>OK (0)</span>
        <span className="text-rose-400">UNAUTHENTICATED (16)</span>
      </div>
    </div>
  );
}

function TenderPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0b1120] p-3 font-mono text-[9.5px] text-slate-200 sm:p-4">
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <span className="truncate text-sky-300">tender / multi-tenant</span>
        <span className="shrink-0 rounded bg-violet-500/15 px-1.5 py-0.5 text-[8.5px] font-semibold text-violet-300">
          Dynamic RBAC
        </span>
      </div>
      <div className="my-auto space-y-2 py-2">
        <div className="grid grid-cols-4 gap-1.5 text-center text-[8px]">
          {[
            { label: 'Shortlist', cls: 'border-sky-500/35 bg-sky-500/10 text-sky-300' },
            { label: 'Tasks', cls: 'border-amber-500/35 bg-amber-500/10 text-amber-300' },
            { label: 'Approvals', cls: 'border-violet-500/35 bg-violet-500/10 text-violet-300' },
            { label: 'Win/Loss', cls: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300' },
          ].map((step) => (
            <div key={step.label} className={`rounded-md border px-1 py-1.5 font-semibold ${step.cls}`}>
              {step.label}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-2 text-[8.5px]">
          <span className="text-slate-300">Exec → HOD → Mgr → Final</span>
          <span className="text-emerald-400">Audit Log ✓</span>
        </div>
      </div>
      <div className="flex justify-between border-t border-slate-800 pt-2 text-[8.5px] text-slate-500">
        <span>Tenant Isolated</span>
        <span>Tender &amp; Task History</span>
      </div>
    </div>
  );
}

function AnalyticsPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0b1120] p-3 font-sans text-slate-200 sm:p-4">
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <span className="truncate font-mono text-[9.5px] text-emerald-300 sm:text-[10px]">plant / daily-report</span>
        <span className="shrink-0 rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-sky-300">
          SQL Views
        </span>
      </div>
      <div className="my-auto grid grid-cols-3 gap-2 py-2">
        {[
          { label: 'Gross Margin', bar: 'w-4/5 bg-emerald-400' },
          { label: 'Daily Sales', bar: 'w-3/4 bg-sky-400' },
          { label: 'Production', bar: 'w-5/6 bg-violet-400' },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-lg border border-slate-800 bg-slate-900/70 p-2">
            <p className="truncate font-mono text-[8px] text-slate-400">{kpi.label}</p>
            <div className="mt-2.5 h-1.5 w-full rounded bg-slate-800">
              <div className={`h-1.5 rounded ${kpi.bar}`} />
            </div>
            <div className="mt-2 flex items-end gap-1 h-7">
              <span className="w-1.5 h-3 rounded-t bg-slate-700" />
              <span className="w-1.5 h-5 rounded-t bg-sky-500/60" />
              <span className="w-1.5 h-4 rounded-t bg-sky-400/80" />
              <span className="w-1.5 h-7 rounded-t bg-emerald-400/90" />
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between border-t border-slate-800 pt-2 font-mono text-[8.5px] text-slate-500">
        <span>Product Breakdown</span>
        <span>Executive Overview</span>
      </div>
    </div>
  );
}

function MarketplacePreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0b1120] p-3 font-sans text-slate-200 sm:p-4">
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <span className="truncate font-mono text-[9.5px] text-amber-300 sm:text-[10px]">book-talk / local-b2b</span>
        <span className="shrink-0 rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-amber-300">
          Books &amp; Bundles
        </span>
      </div>
      <div className="my-auto grid grid-cols-2 gap-2.5 py-2">
        <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
          <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-sky-300">
            Single Book
          </span>
          <div className="mt-2 h-2 w-4/5 rounded bg-slate-300/80" />
          <div className="mt-1.5 h-1.5 w-3/5 rounded bg-slate-600" />
          <p className="mt-2.5 font-mono text-[8.5px] text-emerald-300">Local Buy / Sell</p>
        </div>
        <div className="rounded-lg border border-amber-500/30 bg-amber-950/15 p-2.5">
          <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-amber-300">
            B2B Bundle
          </span>
          <div className="mt-2 flex gap-1">
            <span className="h-4 w-3 rounded-sm bg-amber-400/50" />
            <span className="h-4 w-3 rounded-sm bg-sky-400/50" />
            <span className="h-4 w-3 rounded-sm bg-emerald-400/50" />
          </div>
          <p className="mt-2 font-mono text-[8.5px] text-amber-200">Bulk Local Trade</p>
        </div>
      </div>
      <div className="flex justify-between border-t border-slate-800 pt-2 font-mono text-[8.5px] text-slate-500">
        <span>Area-Based Discovery</span>
        <span>Buyer ↔ Seller</span>
      </div>
    </div>
  );
}

export function ProjectCard({ project, index, onInspect }: ProjectCardProps) {
  const renderPreview = () => {
    if (project.previewImage) {
      return (
        <div className="flex h-full w-full items-center justify-center bg-[var(--bg-tertiary)] p-2">
          <img
            src={`${import.meta.env.BASE_URL}${project.previewImage}`}
            alt={`${project.title} storefront screenshot`}
            loading="lazy"
            className="h-full w-full rounded-md object-cover object-top"
          />
        </div>
      );
    }
    if (project.previewType === 'tender') return <TenderPreview />;
    if (project.previewType === 'analytics') return <AnalyticsPreview />;
    if (project.previewType === 'marketplace') return <MarketplacePreview />;
    if (project.previewType === 'python-poc') return <PythonPocPreview />;
    if (project.previewType === 'grpc') return <GrpcPreview />;
    return <KanbanPreview />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="h-full"
    >
      <SpotlightCard className="h-full" contentClassName="flex flex-col">
        {/* Visual Preview */}
        <button
          type="button"
          onClick={() => onInspect(project)}
          aria-label={`Inspect ${project.title} architecture and case study`}
          className="focus-ring relative block min-h-[195px] w-full overflow-hidden border-b border-[var(--border-color)] text-left sm:aspect-[16/9.4] sm:min-h-0"
        >
          <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
            {renderPreview()}
          </div>
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-950/0 transition-colors duration-300 group-hover:bg-slate-950/50">
            <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-sky-400/50 bg-slate-950/90 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-sky-300 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <Layers className="h-3.5 w-3.5" />
              Inspect Architecture
            </span>
          </div>
        </button>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-tertiary)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                {project.category}
              </span>
              {project.githubAccount ? (
                <span className="font-mono text-[10px] text-[var(--text-muted)]">
                  @{project.githubAccount}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-muted)]">
                  <Lock className="h-2.5 w-2.5" />
                  Production / Private
                </span>
              )}
            </div>
            {project.liveUrl && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </span>
            )}
          </div>

          <h3 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-[var(--accent)]">{project.tagline}</p>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--border-color)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Footer actions */}
          <div className="mt-auto pt-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-color)] pt-5">
              <div className="flex items-center gap-3.5">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Code
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--text-muted)]">
                    <Lock className="h-3.5 w-3.5" />
                    Private Repo
                  </span>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold text-[var(--accent-emerald)] transition hover:opacity-80"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => onInspect(project)}
                className="focus-ring inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-tertiary)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-slate-950"
              >
                Case Study
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}
