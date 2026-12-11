import { useState } from 'react';
import {
  FaCloud,
  FaDatabase,
  FaExternalLinkAlt,
  FaGithub,
  FaLayerGroup,
  FaServer,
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
    gradient: 'from-slate-900 via-sky-950 to-slate-900',
    badge: 'text-sky-400 border-sky-400/30 bg-sky-500/10',
    command: '$ terraform apply && kubectl get pods',
  },
  backend: {
    gradient: 'from-slate-900 via-emerald-950 to-slate-900',
    badge: 'text-emerald-400 border-emerald-400/30 bg-emerald-500/10',
    command: 'GET /api/v1/ranks  •  200 OK',
  },
  fullstack: {
    gradient: 'from-slate-900 via-indigo-950 to-slate-900',
    badge: 'text-indigo-400 border-indigo-400/30 bg-indigo-500/10',
    command: 'React ↔ Express API ↔ PostgreSQL',
  },
  frontend: {
    gradient: 'from-slate-900 via-purple-950 to-slate-900',
    badge: 'text-purple-400 border-purple-400/30 bg-purple-500/10',
    command: 'React + TypeScript + Tailwind UI',
  },
  'ai-ml': {
    gradient: 'from-slate-900 via-fuchsia-950 to-slate-900',
    badge: 'text-fuchsia-400 border-fuchsia-400/30 bg-fuchsia-500/10',
    command: 'model.predict()  •  Pipeline Ready',
  },
};

function renderCategoryIcon(category: Project['category']) {
  switch (category) {
    case 'devops':
      return <FaCloud className="text-3xl text-sky-400" />;
    case 'backend':
      return <FaDatabase className="text-3xl text-emerald-400" />;
    case 'fullstack':
      return <FaLayerGroup className="text-3xl text-indigo-400" />;
    default:
      return <FaServer className="text-3xl text-primary-400" />;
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

  return (
    <section id="projects" className="section-container">
      <SectionHeading title="Featured Work" subtitle="What I've built" />

      {uniqueCategories.length > 1 && (
        <div className="mb-12 flex flex-wrap justify-center gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setActiveCategory(cat.value)}
              className={`cursor-pointer rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat.value
                  ? 'border-primary-500 bg-linear-to-r from-primary-600 to-primary-500 text-white shadow-md shadow-primary-500/20'
                  : 'border-surface-200 bg-white/80 text-surface-600 hover:border-primary-400/50 hover:text-surface-900 dark:border-surface-800 dark:bg-surface-900/70 dark:text-surface-400 dark:hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => {
          const safeGithubUrl = getSafeUrl(project.githubLink);
          const safeLiveUrl = getSafeUrl(project.liveLink);
          const preview = categoryPreviewConfig[project.category];

          return (
            <article
              key={project.id}
              className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-surface-200/80 bg-white/90 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-400/50 hover:shadow-xl dark:border-surface-800 dark:bg-surface-900/80"
            >
              <div className="relative flex h-48 items-center justify-center overflow-hidden border-b border-surface-200/80 bg-surface-100 dark:border-surface-800 dark:bg-surface-900">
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
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                      </div>
                      <FaTerminal className="text-xs text-white/50" />
                    </div>

                    <div className="relative z-10 flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md">
                        {renderCategoryIcon(project.category)}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate font-mono text-xs text-white/85">
                          {preview.command}
                        </div>
                        <div className="mt-1 truncate text-[11px] text-white/60">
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
                  className={`absolute left-3 top-3 z-20 rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${
                    project.image
                      ? 'border-white/25 bg-black/55 text-white'
                      : preview.badge
                  }`}
                >
                  {categoryLabels[project.category]}
                </span>

                <div className="absolute inset-0 z-20 flex items-center justify-center gap-4 bg-primary-950/55 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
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
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg transition-transform hover:scale-110"
                    >
                      <FaExternalLinkAlt className="text-base" />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex grow flex-col p-6">
                <h3 className="mb-3 font-display text-xl font-bold text-surface-900 transition-colors group-hover:text-primary-500 dark:text-white">
                  {project.title}
                </h3>

                <p className="mb-5 grow text-sm leading-relaxed text-surface-600 dark:text-surface-400">
                  {project.description}
                </p>

                <div className="mb-5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-surface-200/70 bg-surface-100/80 px-2.5 py-1 font-mono text-[11px] font-medium text-surface-700 dark:border-surface-700/70 dark:bg-surface-800 dark:text-surface-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center gap-4 border-t border-surface-100 pt-4 text-xs font-semibold dark:border-surface-800">
                  {safeGithubUrl && (
                    <a
                      href={safeGithubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-surface-700 transition-colors hover:text-primary-500 dark:text-surface-300 dark:hover:text-primary-400"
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
                      className="ml-auto inline-flex items-center gap-1.5 text-primary-600 transition-colors hover:text-primary-500 dark:text-primary-400"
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
