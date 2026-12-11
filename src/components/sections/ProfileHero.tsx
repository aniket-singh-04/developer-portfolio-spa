import type { MouseEvent } from 'react';
import {
  FaArrowRight,
  FaCheckCircle,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaTerminal,
} from 'react-icons/fa';
import { personalInfo, socialLinks } from '../../data/personal';
import { getSafeUrl } from '../../utils/safeUrl';
import Button from '../ui/Button';

const githubLink = getSafeUrl(socialLinks.find((link) => link.platform === 'GitHub')?.url) ?? '#';
const linkedinLink = getSafeUrl(socialLinks.find((link) => link.platform === 'LinkedIn')?.url) ?? '#';

const pipelineStages = [
  { stage: 'IaC', tool: 'Terraform + VPC', status: 'Provisioned' },
  { stage: 'Cluster', tool: 'Ansible + K3s', status: 'Healthy' },
  { stage: 'SecOps', tool: 'Jenkins + Trivy', status: 'Verified' },
  { stage: 'GitOps', tool: 'ArgoCD + Grafana', status: 'Synced' },
];

const heroStats = [
  { label: 'CGPA', value: '8.13' },
  { label: 'Internship', value: 'AWS (AICTE)' },
  { label: 'Projects', value: '9+ Built' },
];

export default function ProfileHero() {
  const scrollToProjects = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const projectsSection = document.querySelector('#projects');
    projectsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden py-2 md:py-5"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-24 right-[10%] h-136 w-136 rounded-full bg-primary-500/18 blur-[130px]" />
        <div className="absolute -bottom-32 -left-[8%] h-120 w-120 rounded-full bg-accent-500/16 blur-[120px]" />
        <div className="bg-grid absolute inset-0 opacity-65" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Copy */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-600 backdrop-blur-md dark:text-emerald-400 sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {personalInfo.availability}
          </div>

          <h1 className="mb-4 font-display text-4xl font-bold leading-[1.06] tracking-tight text-surface-900 dark:text-white sm:text-5xl lg:text-[3.5rem]">
            Automating cloud &amp;{' '}
            <span className="gradient-text animate-gradient">shipping reliable systems.</span>
          </h1>

          <p className="mb-3 max-w-2xl font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary-600 dark:text-accent-400 sm:text-sm">
            {personalInfo.name} — {personalInfo.title}
          </p>

          <p className="mb-7 max-w-2xl text-base leading-relaxed text-surface-600 dark:text-surface-400 sm:text-lg">
            {personalInfo.summary}
          </p>

          <div className="mb-8 flex flex-wrap items-center justify-center gap-3.5 md:justify-start">
            <Button
              href="#projects"
              onClick={scrollToProjects}
              icon={<FaArrowRight className="text-xs" />}
            >
              Explore Projects
            </Button>
            <Button href={personalInfo.resumeLink} variant="secondary" download>
              Download Resume
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-card inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-surface-700 transition-all hover:-translate-y-0.5 hover:border-primary-400/50 hover:text-primary-600 dark:text-surface-200 dark:hover:text-accent-400"
            >
              <FaGithub className="text-base" />
              github.com/aniket-singh-04
            </a>
            <a
              href={linkedinLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-card inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-surface-700 transition-all hover:-translate-y-0.5 hover:border-primary-400/50 hover:text-primary-600 dark:text-surface-200 dark:hover:text-accent-400"
            >
              <FaLinkedin className="text-base text-primary-500" />
              LinkedIn
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="bento-card inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-surface-700 transition-all hover:-translate-y-0.5 hover:border-primary-400/50 hover:text-primary-600 dark:text-surface-200 dark:hover:text-accent-400"
            >
              <FaEnvelope className="text-sm text-accent-500" />
              Email
            </a>
          </div>
        </div>

        {/* Right Modern Bento Profile & Infra Card */}
        <div className="lg:col-span-5">
          <div className="bento-card relative overflow-hidden rounded-3xl p-5 sm:p-6">
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary-500/20 blur-3xl" />

            {/* Top Terminal Chrome */}
            <div className="mb-5 flex items-center justify-between border-b border-surface-200/80 pb-3.5 dark:border-white/10">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 font-mono text-[11px] text-surface-500 dark:text-surface-400">
                  aniket@aws-k3s-cluster
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                ONLINE
              </span>
            </div>

            {/* Identity Row */}
            <div className="mb-5 flex items-center gap-4">
              <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-2xl border-2 border-primary-500/30 bg-surface-100 shadow-lg dark:bg-surface-800 sm:h-20 sm:w-20">
                <img
                  src={personalInfo.avatarUrl}
                  alt={`${personalInfo.name} portrait`}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold text-surface-900 dark:text-white sm:text-xl">
                  {personalInfo.name}
                </h2>
                <p className="text-xs font-medium text-primary-600 dark:text-accent-400">
                  DevOps &amp; AWS Cloud Engineer
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-surface-500 dark:text-surface-400">
                  <FaMapMarkerAlt className="text-accent-500" />
                  Bhopal, India • Class of 2027
                </p>
              </div>
            </div>

            {/* Pipeline Bento Block */}
            <div className="mb-5 rounded-2xl border border-surface-200/80 bg-surface-50/90 p-4 dark:border-white/8 dark:bg-black/30">
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-surface-600 dark:text-surface-300">
                  <FaTerminal className="text-primary-500" />
                  gitops-pipeline.yaml
                </span>
                <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                  4/4 stages passing
                </span>
              </div>

              <div className="space-y-2">
                {pipelineStages.map((item) => (
                  <div
                    key={item.stage}
                    className="flex items-center justify-between rounded-xl border border-surface-200/70 bg-white/80 px-3 py-2 dark:border-white/6 dark:bg-white/4"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-md bg-primary-500/12 px-2 py-0.5 font-mono text-[10px] font-bold text-primary-600 dark:text-primary-400">
                        {item.stage}
                      </span>
                      <span className="font-mono text-xs font-medium text-surface-700 dark:text-surface-200">
                        {item.tool}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <FaCheckCircle className="text-[10px]" />
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Metrics Row */}
            <div className="grid grid-cols-3 gap-2.5">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-surface-200/80 bg-surface-50/80 px-3 py-2.5 text-center dark:border-white/8 dark:bg-white/4"
                >
                  <div className="font-display text-sm font-bold text-surface-900 dark:text-white sm:text-base">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-surface-500 dark:text-surface-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
