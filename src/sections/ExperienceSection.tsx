import { motion } from 'framer-motion';
import { Building2, Calendar, TrendingUp } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { SpotlightCard } from '../components/SpotlightCard';

export function ExperienceSection() {
  return (
    <section id="experience" className="section-shell">
      <div className="container-wide">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mono-label">Work History</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Real company experience building live software — growing from an intern into a full-time developer.
          </p>
        </div>

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] bg-gradient-to-b from-[var(--accent)] via-sky-500/40 to-transparent sm:left-5"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative pl-10 sm:pl-14"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-[5px] top-7 h-4 w-4 rounded-full border-[3px] border-[var(--bg-primary)] sm:left-[13px] ${
                    idx === 0
                      ? 'bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.7)]'
                      : 'bg-[var(--accent)] shadow-[0_0_10px_var(--accent-glow)]'
                  }`}
                />

                <SpotlightCard className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-xl font-extrabold text-[var(--text-primary)]">
                          {exp.role}
                        </h3>
                        <span className="rounded-full border border-[var(--border-color)] bg-[var(--bg-tertiary)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[var(--text-secondary)]">
                          {exp.type}
                        </span>
                      </div>
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[var(--accent)]">
                        <Building2 className="h-4 w-4" />
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-2 sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
                        <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                        {exp.period}
                      </span>
                      {exp.progression && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                          <TrendingUp className="h-3 w-3" />
                          {exp.progression}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--border-color)] pt-5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-color)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
