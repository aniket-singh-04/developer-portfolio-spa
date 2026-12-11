import type { MouseEvent } from 'react';
import { FaArrowRight, FaEnvelope, FaGithub, FaLinkedin, FaTerminal } from 'react-icons/fa';
import { personalInfo, socialLinks } from '../../data/personal';
import { getSafeUrl } from '../../utils/safeUrl';
import Button from '../ui/Button';

const githubLink = getSafeUrl(socialLinks.find((link) => link.platform === 'GitHub')?.url) ?? '#';
const linkedinLink = getSafeUrl(socialLinks.find((link) => link.platform === 'LinkedIn')?.url) ?? '#';

const heroHighlights = [
  { label: 'Cloud', value: 'AWS VPC • EC2 • Lambda' },
  { label: 'DevSecOps', value: 'K3s • ArgoCD • Jenkins' },
  { label: 'IaC', value: 'Terraform • Ansible' },
  { label: 'Stack', value: 'Node.js • TypeScript • React' },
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
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-2 text-left md:py-5"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-1/4 -right-[15%] h-150 w-150 rounded-full bg-primary-500/20 blur-[130px] mix-blend-screen" />
        <div className="absolute -bottom-32 -left-[10%] h-125 w-125 rounded-full bg-accent-500/20 blur-[110px] mix-blend-screen" />
        <div className="absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 bg-grid opacity-60" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="flex flex-col items-center text-center md:items-start md:text-left lg:col-span-7">
          <div className="glow mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary-500/30 bg-primary-500/10 px-4 py-2 text-xs font-semibold tracking-wide text-primary-600 backdrop-blur-md dark:text-primary-400 sm:text-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            {personalInfo.availability}
          </div>

          <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-surface-200/80 bg-white/70 px-3 py-1.5 font-mono text-xs font-medium text-surface-600 shadow-xs backdrop-blur-md dark:border-surface-800 dark:bg-surface-900/70 dark:text-surface-300">
            <FaTerminal className="text-primary-500" />
            <span>{personalInfo.title}</span>
          </div>

          <h1 className="mb-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-surface-900 dark:text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="gradient-text animate-gradient">{personalInfo.name}</span>
          </h1>

          <p className="mb-4 max-w-2xl text-lg font-medium text-surface-700 dark:text-surface-200 sm:text-xl">
            {personalInfo.tagline}
          </p>

          <p className="mb-7 max-w-2xl text-sm leading-relaxed text-surface-600 dark:text-surface-400 sm:text-base">
            {personalInfo.summary}
          </p>

          <div className="mb-8 grid w-full max-w-2xl grid-cols-2 gap-2.5 sm:grid-cols-4">
            {heroHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-surface-200/80 bg-white/70 px-3 py-2.5 text-left shadow-xs backdrop-blur-md transition-colors hover:border-primary-400/50 dark:border-surface-800 dark:bg-surface-900/60"
              >
                <div className="text-[10px] font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                  {item.label}
                </div>
                <div className="mt-0.5 truncate font-mono text-[11px] font-medium text-surface-700 dark:text-surface-200">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div className="mb-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <Button href="#projects" onClick={scrollToProjects} icon={<FaArrowRight className="text-sm" />}>
              View My Work
            </Button>
            <Button href={personalInfo.resumeLink} variant="secondary" download>
              Download Resume
            </Button>
          </div>

          <div className="flex items-center gap-4 text-surface-500 dark:text-surface-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Connect with me</span>
            <div className="h-px w-10 bg-surface-300 dark:bg-surface-700" />
            <div className="flex gap-2">
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-surface-200/80 bg-white/70 text-surface-700 shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary-500/50 hover:text-primary-500 dark:border-surface-800 dark:bg-surface-900/70 dark:text-surface-300"
              >
                <FaGithub className="text-lg" />
              </a>
              <a
                href={linkedinLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-surface-200/80 bg-white/70 text-surface-700 shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary-500/50 hover:text-primary-500 dark:border-surface-800 dark:bg-surface-900/70 dark:text-surface-300"
              >
                <FaLinkedin className="text-lg" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Send Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-surface-200/80 bg-white/70 text-surface-700 shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary-500/50 hover:text-primary-500 dark:border-surface-800 dark:bg-surface-900/70 dark:text-surface-300"
              >
                <FaEnvelope className="text-lg" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative mt-4 flex items-center justify-center lg:col-span-5 lg:mt-0">
          <div className="relative h-64 w-64 sm:h-76 sm:w-76 md:h-88 md:w-88 lg:h-104 lg:w-104">
            {/* Rotating Outer Ring */}
            <div className="animate-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-primary-500/35" />
            <div className="absolute inset-3 rounded-full border border-accent-500/20" />

            {/* Ambient Glow */}
            <div className="animate-pulse-glow absolute inset-5 rounded-full bg-linear-to-br from-primary-500 to-accent-500 opacity-25 blur-2xl" />

            {/* Avatar */}
            <div className="absolute inset-6 overflow-hidden rounded-full border-4 border-white/90 bg-surface-100 shadow-2xl dark:border-surface-900 dark:bg-surface-800 sm:inset-8 sm:border-6">
              <img
                src={personalInfo.avatarUrl}
                alt={`${personalInfo.name} portrait`}
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* Cloud & IaC Floating Card */}
            <div className="animate-float-slow hidden md:flex absolute -left-8 top-12 items-center gap-3 rounded-2xl border border-surface-200/70 bg-white/85 p-3.5 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-surface-900/85">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/15 font-mono text-xs font-bold text-orange-500">
                AWS
              </div>
              <div>
                <div className="text-xs font-bold text-surface-900 dark:text-white">Cloud &amp; IaC</div>
                <div className="font-mono text-[11px] text-surface-500 dark:text-surface-400">
                  Terraform • VPC
                </div>
              </div>
            </div>

            {/* DevSecOps Floating Card */}
            <div className="animate-float-slow hidden md:flex absolute -right-8 bottom-14 items-center gap-3 rounded-2xl border border-surface-200/70 bg-white/85 p-3.5 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-surface-900/85">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/15 font-mono text-xs font-bold text-primary-500">
                K3s
              </div>
              <div>
                <div className="text-xs font-bold text-surface-900 dark:text-white">DevSecOps</div>
                <div className="font-mono text-[11px] text-surface-500 dark:text-surface-400">
                  Docker • ArgoCD
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
