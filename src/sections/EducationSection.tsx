import { motion } from 'framer-motion';
import { Award, BookOpen, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { SpotlightCard } from '../components/SpotlightCard';

export function EducationSection() {
  const primary = EDUCATION.find((e) => e.primary);
  const secondary = EDUCATION.filter((e) => !e.primary);

  return (
    <section id="education" className="section-shell">
      <div className="container-wide">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mono-label">Academic Foundation</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Education & <span className="text-gradient">Qualifications</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Strong computer science foundation backed by consistent academic performance.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mx-auto grid max-w-5xl items-stretch gap-5 md:grid-cols-12"
        >
          {primary && (
            <SpotlightCard
              className="relative md:col-span-7"
              contentClassName="flex flex-col justify-between p-6 sm:p-8"
            >
              <div>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-sky-400 via-blue-500 to-emerald-400"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent)]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {primary.degree}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    Distinction
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-[1.7rem]">
                  {primary.field}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-[var(--accent)]">
                  {primary.institution}
                </p>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-3 border-t border-[var(--border-color)] pt-5 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                    <Calendar className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Duration
                    </p>
                    <p className="text-sm font-bold text-[var(--text-primary)]">{primary.period}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/5 px-4 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-[var(--accent-emerald)]">
                    <Award className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {primary.scoreLabel}
                    </p>
                    <p className="font-mono text-sm font-extrabold text-[var(--accent-emerald)]">
                      {primary.score}
                    </p>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          )}

          <div className="grid gap-5 md:col-span-5">
            {secondary.map((school) => (
              <SpotlightCard
                key={school.degree}
                className="p-5 sm:p-6"
                contentClassName="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--accent)]">
                    <BookOpen className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                      {school.degree}
                    </span>
                    <h4 className="mt-0.5 text-sm font-bold leading-snug text-[var(--text-primary)]">
                      {school.field}
                    </h4>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {school.institution}
                    </p>
                    <p className="mt-1 font-mono text-[10.5px] text-[var(--text-muted)]">
                      {school.period}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-row items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3.5 py-2 sm:min-w-[76px] sm:flex-col sm:gap-0 sm:py-2.5 sm:text-center">
                  <span className="font-mono text-base font-extrabold leading-tight text-[var(--accent)]">
                    {school.score}
                  </span>
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {school.scoreLabel}
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
