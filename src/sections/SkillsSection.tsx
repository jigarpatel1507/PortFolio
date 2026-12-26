import { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';
import { SpotlightCard } from '../components/SpotlightCard';
import { TechIcon } from '../components/TechIcon';

type FilterId = 'all' | SkillCategory['id'];

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & APIs' },
  { id: 'database', label: 'Databases & SQL' },
  { id: 'languages', label: 'Languages' },
  { id: 'ai', label: 'Claude AI' },
  { id: 'tools', label: 'Tools' },
  { id: 'concepts', label: 'Architecture' },
];

export function SkillsSection() {
  const [filter, setFilter] = useState<FilterId>('all');

  const visibleCategories =
    filter === 'all' ? SKILL_CATEGORIES : SKILL_CATEGORIES.filter((c) => c.id === filter);

  return (
    <section id="skills" className="section-shell">
      <div className="container-wide">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mono-label">Skills &amp; Tools</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Technologies I <span className="text-gradient">Work With</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Everything I use to design, build, test, and launch complete web applications — organized clearly by area.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`focus-ring rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-slate-950'
                    : 'border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div
          className={`grid gap-5 ${
            visibleCategories.length === 1 ? 'mx-auto max-w-2xl grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="h-full"
            >
              <SpotlightCard className="h-full p-6" contentClassName="flex flex-col">
                <div className="mb-4 border-b border-[var(--border-color)] pb-3">
                  <h3 className="text-base font-extrabold text-[var(--text-primary)]">{cat.title}</h3>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">{cat.subtitle}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                    >
                      {item.tech && <TechIcon id={item.tech} className="h-3.5 w-3.5 shrink-0" />}
                      <span>{item.name}</span>
                      {item.badge && (
                        <span className="ml-0.5 rounded bg-emerald-500/15 px-1.5 py-0.2 font-mono text-[9px] font-bold uppercase text-emerald-400">
                          {item.badge}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
