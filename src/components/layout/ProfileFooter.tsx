import type { ReactNode } from 'react';
import {
  FaArrowUp,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaHeart,
  FaLinkedin,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { navLinks, personalInfo, socialLinks } from '../../data/personal';
import { getSafeUrl } from '../../utils/safeUrl';

const iconMap: Record<string, ReactNode> = {
  FaGithub: <FaGithub />,
  FaLinkedin: <FaLinkedin />,
  FaEnvelope: <FaEnvelope />,
};

export default function ProfileFooter() {
  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-surface-200/70 bg-surface-100/40 dark:border-white/8 dark:bg-black/30">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary-500/6 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Telemetry */}
          <div className="md:col-span-5">
            <div className="mb-3 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-primary-500 to-accent-500 font-display text-sm font-bold text-white shadow-sm">
                AS
              </div>
              <span className="font-display text-xl font-bold text-surface-900 dark:text-white">
                {personalInfo.name.split(' ')[0]}
                <span className="text-accent-500">.</span>tech
              </span>
            </div>

            <p className="mb-4 max-w-sm text-sm leading-relaxed text-surface-600 dark:text-surface-400">
              {personalInfo.tagline}
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-surface-200/80 bg-white/70 px-3 py-1 font-mono text-[11px] text-surface-600 dark:border-white/10 dark:bg-white/5 dark:text-surface-300">
              <FaMapMarkerAlt className="text-accent-500" />
              {personalInfo.location}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-surface-500 dark:text-surface-400">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="font-medium text-surface-600 transition-colors hover:text-primary-600 dark:text-surface-400 dark:hover:text-accent-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Actions */}
          <div className="flex flex-col justify-between gap-6 md:col-span-3 md:items-end">
            <div className="w-full md:text-right">
              <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-surface-500 dark:text-surface-400">
                Connect &amp; Resources
              </h3>

              <div className="mb-4 flex items-center gap-2.5 md:justify-end">
                {socialLinks.map((link) => {
                  const safeHref = getSafeUrl(link.url) ?? '#';
                  const isHttp = safeHref.startsWith('http');

                  return (
                    <a
                      key={link.platform}
                      href={safeHref}
                      target={isHttp ? '_blank' : undefined}
                      rel={isHttp ? 'noopener noreferrer' : undefined}
                      aria-label={link.platform}
                      className="bento-card flex h-10 w-10 items-center justify-center rounded-xl text-surface-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-500/50 hover:text-primary-500 dark:text-surface-300 dark:hover:text-accent-400"
                      title={link.platform}
                    >
                      {iconMap[link.icon]}
                    </a>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-2.5 md:justify-end">
                <a
                  href={personalInfo.resumeLink}
                  download
                  className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-primary-600 to-accent-500 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:opacity-95"
                >
                  <FaDownload className="text-[11px]" />
                  Resume
                </a>

                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="bento-card inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-surface-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-500/50 hover:text-primary-500 dark:text-surface-200 dark:hover:text-accent-400"
                >
                  <FaArrowUp className="text-[11px]" />
                  Top
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-surface-200/70 pt-6 text-center text-xs text-surface-500 dark:border-white/8 dark:text-surface-400 sm:flex-row sm:text-left">
          <p className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
            © {new Date().getFullYear()} {personalInfo.name}. Built with
            <FaHeart className="text-[11px] text-rose-500" />
            React 19, TypeScript &amp; Tailwind CSS v4.
          </p>
          <span className="inline-flex items-center gap-2 font-mono text-[11px]">
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-emerald-500" />
            {personalInfo.availability}
          </span>
        </div>
      </div>
    </footer>
  );
}
