import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Play, Server } from 'lucide-react';
import { API_ENDPOINTS } from '../data/portfolio';

export function ApiInspector() {
  const [activeId, setActiveId] = useState(API_ENDPOINTS[0].id);
  const [copied, setCopied] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);

  const activeEndpoint = API_ENDPOINTS.find((e) => e.id === activeId) ?? API_ENDPOINTS[0];
  const jsonOutput = JSON.stringify(activeEndpoint.payload, null, 2);
  const byteSize = new Blob([jsonOutput]).size;

  const handleSelect = (id: string) => {
    setActiveId(id);
    setPulseKey((k) => k + 1);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="api" className="section-shell">
      <div className="container-wide">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mono-label inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-tertiary)] px-3 py-1">
            <Server className="h-3 w-3" />
            For Technical Reviewers
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Interactive <span className="text-gradient">API Snapshot</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Recruiters can skip ahead — this section lets engineers preview my profile, skills, and projects in structured JSON format just like a real backend API.
          </p>
        </div>

        <div className="surface-card overflow-hidden rounded-2xl border-[var(--border-color)]">
          <div className="grid lg:grid-cols-12">
            {/* Left endpoint list */}
            <div className="min-w-0 border-b border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Endpoints
                </span>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-400">
                  Client Snapshot
                </span>
              </div>

              <div className="space-y-2">
                {API_ENDPOINTS.map((ep) => {
                  const selected = ep.id === activeId;
                  return (
                    <button
                      key={ep.id}
                      type="button"
                      onClick={() => handleSelect(ep.id)}
                      className={`focus-ring w-full rounded-xl border p-3.5 text-left transition ${
                        selected
                          ? 'border-[var(--accent)] bg-[var(--accent)]/10 shadow-sm'
                          : 'border-[var(--border-color)] bg-[var(--bg-primary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2 font-mono text-xs">
                          <span className="shrink-0 rounded border border-sky-500/30 bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-bold text-sky-400">
                            {ep.method}
                          </span>
                          <span className="truncate font-semibold text-[var(--text-primary)]">{ep.path}</span>
                        </div>
                        <Play
                          className={`h-3.5 w-3.5 shrink-0 transition ${
                            selected ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                          }`}
                        />
                      </div>
                      <p className="mt-1.5 text-xs text-[var(--text-secondary)]">{ep.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right response inspector */}
            <div className="flex min-w-0 flex-col bg-[#0b1120] lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-5 py-3">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {activeEndpoint.status} OK
                  </span>
                  <span className="text-slate-400">application/json</span>
                  <span className="text-slate-500">· {byteSize} B</span>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-2.5 py-1 font-mono text-[11px] text-slate-200 transition hover:border-sky-400 hover:text-sky-300"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied JSON' : 'Copy JSON'}
                </button>
              </div>

              <motion.pre
                key={pulseKey}
                initial={{ opacity: 0.3, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="max-h-[420px] flex-1 overflow-auto p-5 font-mono text-[12px] leading-6 text-sky-100"
              >
                <code>{jsonOutput}</code>
              </motion.pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
