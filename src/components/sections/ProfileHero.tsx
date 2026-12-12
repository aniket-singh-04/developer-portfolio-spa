import type { MouseEvent } from 'react';
import {
  FaArrowRight,
  FaDownload,
  FaEnvelope,
  FaEye,
  FaGithub,
  FaLayerGroup,
  FaLinkedin,
} from 'react-icons/fa';
import { personalInfo, socialLinks } from '../../data/personal';
import { getSafeUrl } from '../../utils/safeUrl';
import InteractiveTerminal from '../ui/InteractiveTerminal';

const githubLink = getSafeUrl(socialLinks.find((link) => link.platform === 'GitHub')?.url) ?? '#';
const linkedinLink = getSafeUrl(socialLinks.find((link) => link.platform === 'LinkedIn')?.url) ?? '#';
const safeEmailHref = getSafeUrl(`mailto:${personalInfo.email}`) ?? '#';
const safeResumeUrl = getSafeUrl(personalInfo.resumeLink);

const stackTicker = [
  'AWS EC2 & VPC',
  'Terraform',
  'Ansible',
  'Kubernetes (K3s)',
  'Docker',
  'Jenkins',
  'ArgoCD',
  'Trivy',
  'SonarQube',
  'Prometheus',
  'Grafana',
  'Node.js',
  'TypeScript',
  'PostgreSQL',
  'Redis',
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
      className="relative flex min-h-[calc(100vh-5rem)] flex-col justify-center overflow-hidden pb-8 pt-8 md:pt-12"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-28 right-[8%] h-136 w-136 rounded-full bg-primary-500/18 blur-[140px]" />
        <div className="absolute -bottom-32 -left-[8%] h-120 w-120 rounded-full bg-accent-500/16 blur-[130px]" />
        <div className="bg-grid absolute inset-0 opacity-65" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Editorial Copy */}
        <div className="flex min-w-0 flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
          <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-600 backdrop-blur-md dark:text-emerald-400 sm:px-4 sm:text-[11px]">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="truncate sm:whitespace-normal">Cluster Online • {personalInfo.availability}</span>
          </div>

          <h1 className="mb-4 font-display text-3xl font-bold leading-[1.08] tracking-tight text-surface-900 dark:text-white sm:text-5xl xl:text-[3.5rem]">
            Engineering Cloud{' '}
            <span className="gradient-text animate-gradient">&amp; DevSecOps Systems.</span>
          </h1>

          <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary-600 dark:text-accent-400 sm:text-sm sm:tracking-[0.14em]">
            {personalInfo.name} — DevOps &amp; AWS Cloud Engineer
          </p>

          <p className="mb-7 max-w-xl text-sm leading-relaxed text-surface-600 dark:text-surface-400 sm:text-lg">
            Automating AWS infrastructure with Terraform &amp; Ansible, shipping GitOps workloads on
            K3s + ArgoCD, and building TypeScript &amp; Node.js backend systems.
          </p>

          {/* Optimized Explore Projects + Resume View/Download Group */}
          <div className="mb-7 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center lg:justify-start">
            <a
              href="#projects"
              onClick={scrollToProjects}
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-linear-to-r from-primary-600 via-primary-500 to-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary-500/35 active:scale-[0.98]"
            >
              <FaLayerGroup className="text-xs opacity-90" />
              <span>Explore Projects</span>
              <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            {safeResumeUrl && (
              <div
                role="group"
                aria-label="Resume actions"
                className="bento-card inline-flex items-center justify-center overflow-hidden rounded-xl p-1"
              >
                <a
                  href={safeResumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold text-surface-800 transition-colors hover:bg-primary-500/10 hover:text-primary-600 dark:text-surface-100 dark:hover:text-accent-400 sm:flex-initial sm:text-sm"
                >
                  <FaEye className="text-xs text-primary-500 dark:text-accent-400" />
                  <span>View Resume</span>
                </a>
                <span className="mx-0.5 h-5 w-px bg-surface-200 dark:bg-white/10" aria-hidden="true" />
                <a
                  href={safeResumeUrl}
                  download="Aniket_Singh_Resume.pdf"
                  aria-label="Download Resume PDF"
                  title="Download Resume PDF"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-surface-600 transition-colors hover:bg-primary-500/10 hover:text-primary-600 dark:text-surface-300 dark:hover:text-accent-400 sm:flex-initial sm:text-sm"
                >
                  <FaDownload className="text-xs" />
                  <span>Download</span>
                </a>
              </div>
            )}
          </div>

          <div className="flex max-w-full flex-wrap items-center justify-center gap-2.5 lg:justify-start">
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-card inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-surface-700 transition-all hover:-translate-y-0.5 hover:border-primary-400/50 hover:text-primary-600 dark:text-surface-200 dark:hover:text-accent-400"
            >
              <FaGithub className="text-sm" />
              GitHub
            </a>
            <a
              href={linkedinLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-card inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-surface-700 transition-all hover:-translate-y-0.5 hover:border-primary-400/50 hover:text-primary-600 dark:text-surface-200 dark:hover:text-accent-400"
            >
              <FaLinkedin className="text-sm text-primary-500" />
              LinkedIn
            </a>
            <a
              href={safeEmailHref}
              className="bento-card inline-flex max-w-full items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-surface-700 transition-all hover:-translate-y-0.5 hover:border-primary-400/50 hover:text-primary-600 dark:text-surface-200 dark:hover:text-accent-400"
            >
              <FaEnvelope className="shrink-0 text-xs text-accent-500" />
              <span className="truncate">{personalInfo.email}</span>
            </a>
          </div>
        </div>

        {/* Right Interactive Cloud Terminal */}
        <div className="min-w-0 lg:col-span-6">
          <InteractiveTerminal />
        </div>
      </div>

      {/* Animated Tech Stack Marquee */}
      <div className="relative z-10 mx-auto mt-12 w-full max-w-7xl overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="bento-card relative overflow-hidden rounded-2xl py-3">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-linear-to-r from-surface-50 to-transparent dark:from-surface-900" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-linear-to-l from-surface-50 to-transparent dark:from-surface-900" />

          <div className="animate-marquee items-center gap-6 px-4">
            {[...stackTicker, ...stackTicker].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 font-mono text-xs font-semibold text-surface-600 dark:text-surface-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
