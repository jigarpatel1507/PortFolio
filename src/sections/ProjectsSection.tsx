import { useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectCard } from '../components/ProjectCard';

type ProjectFilter = 'All' | ProjectItem['category'];

interface ProjectsSectionProps {
  onInspectProject: (project: ProjectItem) => void;
}

const FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: 'All', label: 'All Projects' },
  { id: 'Enterprise', label: 'Production / Enterprise' },
  { id: 'MERN', label: 'Full Stack / MERN' },
  { id: 'Python', label: 'Python Core' },
  { id: 'Microservices', label: 'gRPC / Microservices' },
  { id: 'Spring Boot', label: 'Spring Boot' },
];

export function ProjectsSection({ onInspectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('All');

  const visible =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-shell">
      <div className="container-wide">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mono-label">Real Work &amp; Case Studies · {PROJECTS.length} Projects</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Real business apps and personal projects I built — including tender approvals, daily plant reports, a B2B book marketplace, and live full-stack demos. Click any card for the full story.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`focus-ring rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-slate-950'
                    : 'border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div
          className={`grid gap-6 ${
            visible.length === 1 ? 'mx-auto max-w-xl grid-cols-1' : 'md:grid-cols-2'
          }`}
        >
          {visible.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onInspect={onInspectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
