import { useState } from 'react';
import {
  FaCloud,
  FaDatabase,
  FaExternalLinkAlt,
  FaGithub,
  FaLayerGroup,
  FaServer,
  FaStar,
  FaTerminal,
} from 'react-icons/fa';
import { projects } from '../../data/projects';
import type { Project } from '../../types';
import { getSafeUrl } from '../../utils/safeUrl';
import SectionHeading from '../ui/SectionHeading';

type Category = 'all' | 'devops' | 'ai-ml' | 'fullstack' | 'frontend' | 'backend';

const categoryLabels: Record<Project['category'], string> = {
  devops: 'DevOps & Cloud',
  'ai-ml': 'AI & ML',
  fullstack: 'Full Stack',
  frontend: 'Frontend',
  backend: 'Backend',
};

const categoryPreviewConfig: Record<
  Project['category'],
  { gradient: string; badge: string; command: string }
> = {
  devops: {
    gradient: 'from-slate-950 via-sky-950 to-slate-900',
    badge: 'text-sky-300 border-sky-400/30 bg-sky-500/15',
    command: '$ terraform apply && kubectl get pods',
  },
  backend: {
    gradient: 'from-slate-950 via-emerald-950 to-slate-900',
    badge: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/15',
    command: 'GET /api/v1/leaderboard  •  200 OK',
  },
  fullstack: {
    gradient: 'from-slate-950 via-indigo-950 to-slate-900',
    badge: 'text-indigo-300 border-indigo-400/30 bg-indigo-500/15',
    command: 'React ↔ Express API ↔ PostgreSQL',
  },
  frontend: {
    gradient: 'from-slate-950 via-blue-950 to-slate-900',
    badge: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/15',
    command: 'React + TypeScript + Tailwind UI',
  },
  'ai-ml': {
    gradient: 'from-slate-950 via-cyan-950 to-slate-900',
    badge: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/15',
    command: 'model.predict()  •  Pipeline Ready',
  },
};

function renderCategoryIcon(category: Project['category']) {
  switch (category) {
    case 'devops':
      return <FaCloud className="text-2xl text-sky-400" />;
    case 'backend':
      return <FaDatabase className="text-2xl text-emerald-400" />;
    case 'fullstack':
      return <FaLayerGroup className="text-2xl text-indigo-400" />;
    default:
      return <FaServer className="text-2xl text-accent-400" />;
  }
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const uniqueCategories = Array.from(
    new Set(projects.map((project) => project.category))
  );

  const categories: { label: string; value: Category }[] = [
    { label: 'All Projects', value: 'all' },
    ...uniqueCategories.map((category) => ({
      label: categoryLabels[category],
      value: category,
    })),
  ];

  const filteredProjects = projects.filter(
    (project) => activeCategory === 'all' || project.category === activeCategory
  );

  const featuredProject =
    activeCategory === 'all' || activeCategory === 'devops'
      ? filteredProjects.find((p) => p.id === 1)
      : undefined;

  const gridProjects = featuredProject
    ? filteredProjects.filter((p) => p.id !== featuredProject.id)
    : filteredProjects;

  return (
    <section id="projects" className="section-container">
      <SectionHeading title="Featured Work" subtitle="Production & cloud builds" />

      {uniqueCategories.length > 1 && (
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setActiveCategory(cat.value)}
              className={`cursor-pointer rounded-xl border px-4 py-2 font-mono text-xs font-semibold transition-all duration-200 sm:text-sm ${
                activeCategory === cat.value
                  ? 'border-primary-500/60 bg-linear-to-r from-primary-600 to-accent-500 text-white shadow-md shadow-primary-500/20'
                  : 'bento-card text-surface-600 hover:border-primary-400/50 hover:text-surface-900 dark:text-surface-400 dark:hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      {featuredProject && (() => {
        const safeFeaturedGithub = getSafeUrl(featuredProject.githubLink);
        const safeFeaturedLive = getSafeUrl(featuredProject.liveLink);

        return (
          <article className="bento-card group mb-8 overflow-hidden rounded-3xl transition-all duration-300 hover:border-primary-400/50">
            <div className="grid lg:grid-cols-12">
              <div className="relative flex flex-col justify-between bg-linear-to-br from-slate-950 via-sky-950 to-slate-900 p-6 text-white sm:p-8 lg:col-span-5">
                <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-amber-300">
                    <FaStar className="text-[10px]" />
                    Flagship Architecture
                  </span>
                  <span className="font-mono text-[11px] text-sky-300/80">AWS • K3s • GitOps</span>
                </div>

                <div className="relative z-10 my-6 space-y-2.5">
                  {[
                    { step: '01', name: 'Provision', detail: 'Terraform VPC + EC2' },
                    { step: '02', name: 'Configure', detail: 'Ansible + K3s Cluster' },
                    { step: '03', name: 'CI / SecOps', detail: 'Jenkins + OWASP + Trivy + SonarQube' },
                    { step: '04', name: 'CD & Observe', detail: 'ArgoCD + Prometheus + Grafana' },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 backdrop-blur-md"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[11px] font-bold text-accent-400">
                          {item.step}
                        </span>
                        <span className="text-xs font-semibold text-white">{item.name}</span>
                      </div>
                      <span className="font-mono text-[11px] text-white/70">{item.detail}</span>
                    </div>
                  ))}
                </div>

                <div className="relative z-10 flex items-center gap-2 font-mono text-[11px] text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Declarative GitOps Continuous Delivery
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="rounded-full border border-primary-500/25 bg-primary-500/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-primary-600 dark:text-accent-400">
                      {categoryLabels[featuredProject.category]}
                    </span>
                  </div>

                  <h3 className="mb-3 font-display text-2xl font-bold text-surface-900 transition-colors group-hover:text-primary-500 dark:text-white sm:text-3xl">
                    {featuredProject.title}
                  </h3>

                  <p className="mb-6 text-sm leading-relaxed text-surface-600 dark:text-surface-400 sm:text-base">
                    {featuredProject.description}
                  </p>

                  <div className="mb-6 flex flex-wrap gap-1.5">
                    {featuredProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-surface-200/80 bg-surface-100/80 px-2.5 py-1 font-mono text-[11px] font-medium text-surface-700 dark:border-white/10 dark:bg-white/5 dark:text-surface-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-surface-200/70 pt-5 dark:border-white/8">
                  {safeFeaturedGithub && (
                    <a
                      href={safeFeaturedGithub}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-primary-600 to-accent-500 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:opacity-95"
                    >
                      <FaGithub className="text-sm" />
                      View Architecture &amp; Code
                    </a>
                  )}
                  {safeFeaturedLive && (
                    <a
                      href={safeFeaturedLive}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-surface-200 px-4 py-2.5 text-xs font-semibold text-surface-700 transition-colors hover:border-primary-400 dark:border-white/10 dark:text-surface-200"
                    >
                      Live Demo
                      <FaExternalLinkAlt className="text-[11px]" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })()}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {gridProjects.map((project) => {
          const safeGithubUrl = getSafeUrl(project.githubLink);
          const safeLiveUrl = getSafeUrl(project.liveLink);
          const preview = categoryPreviewConfig[project.category];

          return (
            <article
              key={project.id}
              className="bento-card group flex h-full w-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-400/50"
            >
              <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-surface-200/80 bg-surface-100 dark:border-white/8 dark:bg-surface-900">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className={`relative flex h-full w-full flex-col justify-between bg-linear-to-br ${preview.gradient} p-5 text-white`}
                  >
                    <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
                    <div className="relative z-10 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-rose-400/90" />
                        <span className="h-2 w-2 rounded-full bg-amber-400/90" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
                      </div>
                      <FaTerminal className="text-xs text-white/50" />
                    </div>

                    <div className="relative z-10 flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 backdrop-blur-md">
                        {renderCategoryIcon(project.category)}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate font-mono text-xs text-white/90">
                          {preview.command}
                        </div>
                        <div className="mt-1 truncate font-mono text-[11px] text-white/60">
                          {project.techStack.slice(0, 3).join(' • ')}
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 h-1 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-2/3 rounded-full bg-linear-to-r from-primary-400 to-accent-400" />
                    </div>
                  </div>
                )}

                <span
                  className={`absolute left-3 top-3 z-20 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold backdrop-blur-md ${
                    project.image
                      ? 'border-white/25 bg-black/60 text-white'
                      : preview.badge
                  }`}
                >
                  {categoryLabels[project.category]}
                </span>

                <div className="absolute inset-0 z-20 flex items-center justify-center gap-3.5 bg-surface-950/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                  {safeGithubUrl && (
                    <a
                      href={safeGithubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-surface-900 shadow-lg transition-transform hover:scale-110"
                    >
                      <FaGithub className="text-xl" />
                    </a>
                  )}

                  {safeLiveUrl && (
                    <a
                      href={safeLiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-linear-to-r from-primary-600 to-accent-500 text-white shadow-lg transition-transform hover:scale-110"
                    >
                      <FaExternalLinkAlt className="text-base" />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex grow flex-col p-6">
                <h3 className="mb-2.5 font-display text-lg font-bold text-surface-900 transition-colors group-hover:text-primary-500 dark:text-white sm:text-xl">
                  {project.title}
                </h3>

                <p className="mb-5 grow text-sm leading-relaxed text-surface-600 dark:text-surface-400">
                  {project.description}
                </p>

                <div className="mb-5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-surface-200/70 bg-surface-100/80 px-2 py-1 font-mono text-[11px] font-medium text-surface-700 dark:border-white/8 dark:bg-white/5 dark:text-surface-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center gap-4 border-t border-surface-200/70 pt-4 text-xs font-semibold dark:border-white/8">
                  {safeGithubUrl && (
                    <a
                      href={safeGithubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-surface-700 transition-colors hover:text-primary-500 dark:text-surface-300 dark:hover:text-accent-400"
                    >
                      <FaGithub className="text-sm" />
                      Source Code
                    </a>
                  )}
                  {safeLiveUrl && (
                    <a
                      href={safeLiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1.5 text-primary-600 transition-colors hover:text-accent-500 dark:text-accent-400"
                    >
                      Live Demo
                      <FaExternalLinkAlt className="text-[11px]" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
