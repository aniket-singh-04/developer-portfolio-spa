import { useState, type ReactNode } from 'react';
import {
  FaCheck,
  FaCopy,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaPhoneAlt,
} from 'react-icons/fa';
import { personalInfo, socialLinks } from '../../data/personal';
import { getSafeUrl } from '../../utils/safeUrl';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';

const socialIconMap: Record<string, ReactNode> = {
  FaGithub: <FaGithub className="text-lg" />,
  FaLinkedin: <FaLinkedin className="text-lg" />,
  FaEnvelope: <FaEnvelope className="text-lg" />,
};

export default function Contact() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section id="contact" className="section-container relative">
      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-primary-500/10 blur-[110px]" />

      <SectionHeading title="Get In Touch" subtitle="Let's build something" />

      <div className="mx-auto mt-10 grid max-w-5xl gap-8 lg:grid-cols-2">
        {/* Contact Info */}
        <div className="relative overflow-hidden rounded-3xl border border-surface-200/80 bg-white/90 p-8 shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-primary-400/40 hover:shadow-xl dark:border-surface-800 dark:bg-surface-900/80">
          <div className="absolute left-0 top-0 h-1.5 w-full bg-linear-to-r from-primary-500 to-accent-500" />
          <div className="pointer-events-none absolute -bottom-8 -right-8 text-9xl text-surface-200 opacity-20 dark:text-surface-700">
            <FaPaperPlane />
          </div>

          <h3 className="mb-3 font-display text-2xl font-bold text-surface-900 dark:text-white">
            Let&apos;s talk about your next project or role.
          </h3>
          <p className="mb-8 leading-relaxed text-surface-600 dark:text-surface-400">
            I&apos;m currently open to DevOps, Cloud, SRE, and Full-Stack opportunities. Feel free to
            reach out directly or connect online.
          </p>

          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-surface-200/70 bg-surface-50/80 p-4 dark:border-surface-800 dark:bg-surface-800/50">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-primary-400">
                  <FaEnvelope className="text-lg" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-[11px] font-semibold uppercase tracking-wider text-surface-500">
                    Email
                  </h4>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="block truncate text-sm font-semibold text-surface-900 transition-colors hover:text-primary-500 dark:text-white sm:text-base"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(personalInfo.email, 'email')}
                aria-label="Copy email address"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-surface-200 bg-white text-surface-500 transition-colors hover:border-primary-400 hover:text-primary-500 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-400"
              >
                {copiedField === 'email' ? (
                  <FaCheck className="text-xs text-emerald-500" />
                ) : (
                  <FaCopy className="text-xs" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-surface-200/70 bg-surface-50/80 p-4 dark:border-surface-800 dark:bg-surface-800/50">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-500/10 text-accent-600 dark:text-accent-400">
                  <FaPhoneAlt className="text-lg" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-[11px] font-semibold uppercase tracking-wider text-surface-500">
                    Phone
                  </h4>
                  <a
                    href="tel:+918601442061"
                    className="block truncate text-sm font-semibold text-surface-900 transition-colors hover:text-primary-500 dark:text-white sm:text-base"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(personalInfo.phone, 'phone')}
                aria-label="Copy phone number"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-surface-200 bg-white text-surface-500 transition-colors hover:border-primary-400 hover:text-primary-500 dark:border-surface-700 dark:bg-surface-900 dark:text-surface-400"
              >
                {copiedField === 'phone' ? (
                  <FaCheck className="text-xs text-emerald-500" />
                ) : (
                  <FaCopy className="text-xs" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-surface-200/70 bg-surface-50/80 p-4 dark:border-surface-800 dark:bg-surface-800/50">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-200/70 text-surface-600 dark:bg-surface-700 dark:text-surface-300">
                <FaMapMarkerAlt className="text-lg" />
              </div>
              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-surface-500">
                  Location
                </h4>
                <p className="text-sm font-semibold text-surface-900 dark:text-white sm:text-base">
                  {personalInfo.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions & Online Links */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-surface-200/80 bg-white/90 p-8 shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-primary-400/40 hover:shadow-xl dark:border-surface-800 dark:bg-surface-900/80">
          <div>
            <h3 className="mb-3 font-display text-2xl font-bold text-surface-900 dark:text-white">
              Quick Actions
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-surface-600 dark:text-surface-400">
              {personalInfo.availability}
            </p>

            <div className="flex flex-wrap gap-3">
              <Button href={`mailto:${personalInfo.email}`} icon={<FaPaperPlane className="text-sm" />}>
                Send Email
              </Button>
              <Button href={personalInfo.resumeLink} variant="secondary" download>
                Download Resume
              </Button>
            </div>
          </div>

          <div className="mt-8 border-t border-surface-200/80 pt-6 dark:border-surface-800">
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-surface-500">
              Connect Online
            </h4>
            <div className="space-y-3">
              {socialLinks.map((link) => {
                const safeHref = getSafeUrl(link.url) ?? '#';
                const isHttp = safeHref.startsWith('http');

                return (
                  <a
                    key={link.platform}
                    href={safeHref}
                    target={isHttp ? '_blank' : undefined}
                    rel={isHttp ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between rounded-2xl border border-surface-200/80 bg-surface-50/70 px-4 py-3.5 text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-400/60 hover:bg-white hover:shadow-sm dark:border-surface-800 dark:bg-surface-800/50 dark:hover:bg-surface-800"
                  >
                    <span className="flex items-center gap-3 font-semibold text-surface-900 dark:text-white">
                      <span className="text-primary-500">{socialIconMap[link.icon]}</span>
                      {link.platform}
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-surface-500 transition-colors group-hover:text-primary-500 dark:text-surface-400">
                      {link.username}
                      {isHttp && <FaExternalLinkAlt className="text-[10px]" />}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
