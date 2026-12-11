import type { ReactNode } from 'react';
import { FaArrowUp, FaEnvelope, FaGithub, FaHeart, FaLinkedin } from 'react-icons/fa';
import { personalInfo, socialLinks } from '../../data/personal';
import { getSafeUrl } from '../../utils/safeUrl';

const iconMap: Record<string, ReactNode> = {
  FaGithub: <FaGithub />,
  FaLinkedin: <FaLinkedin />,
  FaEnvelope: <FaEnvelope />,
};

export default function ProfileFooter() {
  return (
    <footer className="relative border-t border-surface-200/70 dark:border-white/8">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary-500/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <div className="mb-3 flex items-center justify-center gap-2.5 md:justify-start">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-linear-to-br from-primary-500 to-accent-500 font-display text-xs font-bold text-white shadow-sm">
                AS
              </div>
              <span className="font-display text-lg font-bold text-surface-900 dark:text-white">
                {personalInfo.name.split(' ')[0]}
                <span className="text-accent-500">.</span>tech
              </span>
            </div>
            <p className="max-w-xs text-sm text-surface-500 dark:text-surface-400">
              {personalInfo.tagline}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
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

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="bento-card inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-surface-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-500/50 hover:text-primary-500 dark:text-surface-200 dark:hover:text-accent-400"
          >
            <FaArrowUp className="text-[11px]" />
            Back to top
          </button>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-surface-200/70 pt-6 text-xs text-surface-500 dark:border-white/8 dark:text-surface-400 sm:flex-row">
          <p className="flex items-center gap-1.5">
            © {new Date().getFullYear()} {personalInfo.name}. Built with
            <FaHeart className="text-[11px] text-rose-500" />
            using React &amp; TypeScript.
          </p>
          <span className="inline-flex items-center gap-2 font-mono text-[11px]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {personalInfo.availability}
          </span>
        </div>
      </div>
    </footer>
  );
}
