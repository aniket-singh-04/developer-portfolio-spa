import { useState } from 'react';
import {
  FaCloud,
  FaDatabase,
  FaExchangeAlt,
  FaExternalLinkAlt,
  FaGithub,
  FaLayerGroup,
  FaLock,
  FaServer,
  FaStar,
  FaTerminal,
} from 'react-icons/fa';
import { projects } from '../../data/projects';
import type { Project } from '../../types';
import { getSafeUrl } from '../../utils/safeUrl';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import SpotlightCard from '../ui/SpotlightCard';

type Category = 'all' | 'devops' | 'ai-ml' | 'fullstack' | 'frontend' | 'backend';

const categoryLabels: Record<Project['category'], string> = {
  devops: 'DevOps & Cloud',
  'ai-ml': 'AI & ML',
  fullstack: 'Full Stack',
  frontend: 'Frontend',
  backend: 'Backend',
};

const flagshipStages = [
  {
    step: '01',
    name: 'Provision',
    detail: 'Terraform VPC + EC2',
    summary: 'Automated AWS VPC, subnets, security groups, and EC2 compute provisioning via declarative Terraform modules.',
  },
  {
    step: '02',
    name: 'Configure',
    detail: 'Ansible + K3s Cluster',
    summary: 'Bootstrapped Ubuntu nodes and lightweight K3s Kubernetes control plane + worker nodes idempotently with Ansible.',
  },
  {
    step: '03',
    name: 'CI / SecOps',
    detail: 'Jenkins + OWASP + Trivy + SonarQube',
    summary: 'Executed automated static analysis, dependency checks, container image vulnerability scans, and DockerHub push.',
  },
  {
    step: '04',
    name: 'CD & Observe',
    detail: 'ArgoCD + Prometheus + Grafana',
    summary: 'Declarative GitOps rolling deployments via ArgoCD backed by Prometheus, Grafana, and Alertmanager telemetry.',
  },
];

function CustomArchitecturePreview({ project }: { project: Project }) {
  if (project.id === 3) {
    // AWS VPC Peering & Bastion Networking Lab
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-linear-to-br from-slate-950 via-sky-950 to-slate-900 p-4 text-white">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative z-10 flex items-center justify-end gap-1.5 font-mono text-[10px] text-sky-300">
          <FaLock className="text-[10px] text-emerald-400" />
          SSH / ICMP Verified
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex-1 rounded-xl border border-sky-400/30 bg-sky-500/10 p-2.5 text-center">
            <div className="font-mono text-[10px] font-bold text-sky-300">VPC-A (Public)</div>
            <div className="mt-0.5 font-mono text-[9px] text-white/70">Bastion Host</div>
          </div>
          <FaExchangeAlt className="shrink-0 text-sm text-emerald-400" />
          <div className="flex-1 rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-2.5 text-center">
            <div className="font-mono text-[10px] font-bold text-cyan-300">VPC-B (Private)</div>
            <div className="mt-0.5 font-mono text-[9px] text-white/70">App EC2 Instance</div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-white/60">
          <span>Route Tables • IGW</span>
          <span className="text-emerald-400">Peering Active</span>
        </div>
      </div>
    );
  }

  if (project.id === 4) {
    // Store Rating Platform
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 p-4 text-white">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative z-10 flex items-center justify-end font-mono text-[10px] text-indigo-300">
          Prisma ORM • PostgreSQL
        </div>

        <div className="relative z-10 flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 backdrop-blur-md">
          <div>
            <div className="font-mono text-[11px] font-bold text-white">Store Rating Monorepo</div>
            <div className="mt-1 flex gap-1.5">
              {['Admin', 'Owner', 'User'].map((role) => (
                <span
                  key={role}
                  className="rounded bg-indigo-500/25 px-1.5 py-0.5 font-mono text-[9px] text-indigo-200"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-amber-500/20 px-2 py-1 font-mono text-xs font-bold text-amber-300">
            <FaStar className="text-[10px]" />
            4.9
          </div>
        </div>

        <div className="relative z-10 font-mono text-[10px] text-white/60">
          React + Vite ↔ Express REST API
        </div>
      </div>
    );
  }

  if (project.id === 5) {
    // Redis Real-time Leaderboard API
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-linear-to-br from-slate-950 via-emerald-950 to-slate-900 p-4 text-white">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative z-10 flex items-center justify-end font-mono text-[10px] text-emerald-300">
          ZSET • ZREVRANK O(log N)
        </div>

        <div className="relative z-10 space-y-1.5">
          {[
            { rank: '#1', name: 'service_alpha', score: '9850', width: 'w-full' },
            { rank: '#2', name: 'edge_worker', score: '8420', width: 'w-4/5' },
            { rank: '#3', name: 'k3s_runner', score: '7190', width: 'w-2/3' },
          ].map((row) => (
            <div
              key={row.rank}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px]"
            >
              <span className="font-bold text-emerald-400">{row.rank}</span>
              <span className="w-24 truncate text-white/85">{row.name}</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <div className={`h-full rounded-full bg-emerald-400 ${row.width}`} />
              </div>
              <span className="text-emerald-300">{row.score}</span>
            </div>
          ))}
        </div>

        <div className="relative z-10 font-mono text-[10px] text-white/60">
          GET /api/leaderboard • 200 OK
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-linear-to-br from-slate-950 via-sky-950 to-slate-900 p-5 text-white">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative z-10 flex justify-end">
        <FaTerminal className="text-xs text-white/50" />
      </div>
      <div className="relative z-10 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10">
          {project.category === 'devops' ? (
            <FaCloud className="text-xl text-sky-400" />
          ) : project.category === 'backend' ? (
            <FaDatabase className="text-xl text-emerald-400" />
          ) : project.category === 'fullstack' ? (
            <FaLayerGroup className="text-xl text-indigo-400" />
          ) : (
            <FaServer className="text-xl text-cyan-400" />
          )}
        </div>
        <div className="min-w-0 font-mono text-xs text-white/85">
          {project.techStack.slice(0, 3).join(' • ')}
        </div>
      </div>
      <div className="relative z-10 h-1 w-full rounded-full bg-white/10">
        <div className="h-full w-2/3 rounded-full bg-linear-to-r from-primary-400 to-accent-400" />
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);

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

  const activeStage = flagshipStages[activeStageIdx];

  return (
    <section id="projects" className="section-container">
      <Reveal>
        <SectionHeading title="Featured Work" subtitle="Cloud & full-stack builds" />
      </Reveal>

      {uniqueCategories.length > 1 && (
        <Reveal delayMs={60}>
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
        </Reveal>
      )}

      {featuredProject && (() => {
        const safeFeaturedGithub = getSafeUrl(featuredProject.githubLink);
        const safeFeaturedLive = getSafeUrl(featuredProject.liveLink);

        return (
          <Reveal delayMs={80}>
            <SpotlightCard className="group mb-8 overflow-hidden rounded-3xl transition-colors hover:border-primary-400/50">
              <div className="grid lg:grid-cols-12">
                <div className="relative flex flex-col justify-between bg-linear-to-br from-slate-950 via-sky-950 to-slate-900 p-6 text-white sm:p-8 lg:col-span-5">
                  <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-amber-300">
                      <FaStar className="text-[10px]" />
                      Flagship Architecture
                    </span>
                    <span className="font-mono text-[11px] text-sky-300/80">Click stage to inspect</span>
                  </div>

                  <div className="relative z-10 my-5 space-y-2">
                    {flagshipStages.map((item, idx) => {
                      const isSelected = idx === activeStageIdx;
                      return (
                        <button
                          key={item.step}
                          type="button"
                          onClick={() => setActiveStageIdx(idx)}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                            isSelected
                              ? 'border-cyan-400/60 bg-cyan-500/15 shadow-md shadow-cyan-500/10'
                              : 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-[11px] font-bold text-accent-400">
                              {item.step}
                            </span>
                            <span className="text-xs font-semibold text-white">{item.name}</span>
                          </div>
                          <span className="font-mono text-[11px] text-white/75">{item.detail}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative z-10 rounded-xl border border-white/10 bg-black/35 p-3 font-mono text-[11px] leading-relaxed text-cyan-200">
                    <span className="mr-1.5 font-bold text-emerald-400">[{activeStage.step}]</span>
                    {activeStage.summary}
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
            </SpotlightCard>
          </Reveal>
        );
      })()}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {gridProjects.map((project, idx) => {
          const safeGithubUrl = getSafeUrl(project.githubLink);
          const safeLiveUrl = getSafeUrl(project.liveLink);

          return (
            <Reveal key={project.id} delayMs={idx * 45}>
              <SpotlightCard className="group flex h-full w-full flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1.5 hover:border-primary-400/50">
                <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-surface-200/80 bg-surface-100 dark:border-white/8 dark:bg-surface-900">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <CustomArchitecturePreview project={project} />
                  )}

                  <span className="absolute left-3 top-3 z-20 rounded-full border border-white/25 bg-black/65 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white backdrop-blur-md">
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
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
