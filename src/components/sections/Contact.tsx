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
import { getSafeTelUrl, getSafeUrl } from '../../utils/safeUrl';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import SpotlightCard from '../ui/SpotlightCard';

const socialIconMap: Record<string, ReactNode> = {
  FaGithub: <FaGithub className="text-lg" />,
  FaLinkedin: <FaLinkedin className="text-lg" />,
  FaEnvelope: <FaEnvelope className="text-lg" />,
};

export default function Contact() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const safeEmailHref = getSafeUrl(`mailto:${personalInfo.email}`) ?? '#';
  const safePhoneHref = getSafeTelUrl(personalInfo.phone) ?? '#';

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
      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-primary-500/10 blur-[120px]" />

      <Reveal>
        <SectionHeading title="Get In Touch" subtitle="Let's collaborate" />
      </Reveal>

      <div className="mx-auto mt-10 grid max-w-5xl gap-6 lg:grid-cols-2">
        {/* Contact Info Bento */}
        <Reveal delayMs={60} className="min-w-0">
          <SpotlightCard className="h-full overflow-hidden rounded-3xl p-5 sm:p-8">
          <div className="absolute left-0 top-0 h-1 w-full bg-linear-to-r from-primary-500 to-accent-400" />
          <div className="pointer-events-none absolute -bottom-8 -right-8 text-9xl text-surface-200 opacity-15 dark:text-surface-700">
            <FaPaperPlane />
          </div>

          <h3 className="mb-3 font-display text-2xl font-bold text-surface-900 dark:text-white">
            Let&apos;s talk about your next project or role.
          </h3>
          <p className="mb-7 text-sm leading-relaxed text-surface-600 dark:text-surface-400 sm:text-base">
            I&apos;m currently open to DevOps, Cloud, SRE, and Full-Stack opportunities. Reach out
            directly or connect online.
          </p>

          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-surface-200/80 bg-surface-50/80 p-4 dark:border-white/8 dark:bg-white/4">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-accent-400">
                  <FaEnvelope className="text-base" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-mono text-[10px] font-semibold uppercase tracking-wider text-surface-500">
                    Email
                  </h4>
                  <a
                    href={safeEmailHref}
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
                className="flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-surface-200 bg-white px-2.5 text-xs font-medium text-surface-600 transition-colors hover:border-primary-400 hover:text-primary-500 dark:border-white/10 dark:bg-white/5 dark:text-surface-300"
              >
                {copiedField === 'email' ? (
                  <>
                    <FaCheck className="text-[11px] text-emerald-500" />
                    <span className="text-emerald-500">Copied</span>
                  </>
                ) : (
                  <FaCopy className="text-xs" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-surface-200/80 bg-surface-50/80 p-4 dark:border-white/8 dark:bg-white/4">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-500/10 text-accent-600 dark:text-accent-400">
                  <FaPhoneAlt className="text-base" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-mono text-[10px] font-semibold uppercase tracking-wider text-surface-500">
                    Phone
                  </h4>
                  <a
                    href={safePhoneHref}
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
                className="flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-surface-200 bg-white px-2.5 text-xs font-medium text-surface-600 transition-colors hover:border-primary-400 hover:text-primary-500 dark:border-white/10 dark:bg-white/5 dark:text-surface-300"
              >
                {copiedField === 'phone' ? (
                  <>
                    <FaCheck className="text-[11px] text-emerald-500" />
                    <span className="text-emerald-500">Copied</span>
                  </>
                ) : (
                  <FaCopy className="text-xs" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl border border-surface-200/80 bg-surface-50/80 p-4 dark:border-white/8 dark:bg-white/4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-200/70 text-surface-600 dark:bg-white/8 dark:text-surface-300">
                <FaMapMarkerAlt className="text-base" />
              </div>
              <div>
                <h4 className="font-mono text-[10px] font-semibold uppercase tracking-wider text-surface-500">
                  Location
                </h4>
                <p className="text-sm font-semibold text-surface-900 dark:text-white sm:text-base">
                  {personalInfo.location}
                </p>
              </div>
            </div>
          </div>
        </SpotlightCard>
        </Reveal>

        {/* Quick Actions Bento */}
        <Reveal delayMs={120} className="min-w-0">
          <SpotlightCard className="flex h-full flex-col justify-between rounded-3xl p-5 sm:p-8">
          <div>
            <h3 className="mb-3 font-display text-2xl font-bold text-surface-900 dark:text-white">
              Quick Actions
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-surface-600 dark:text-surface-400">
              {personalInfo.availability}
            </p>

            <div className="flex flex-wrap gap-3">
              <Button href={safeEmailHref} icon={<FaPaperPlane className="text-sm" />}>
                Send Email
              </Button>
              <Button href={personalInfo.resumeLink} variant="secondary" download>
                Download Resume
              </Button>
            </div>
          </div>

          <div className="mt-8 border-t border-surface-200/80 pt-6 dark:border-white/8">
            <h4 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-surface-500">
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
                    className="group flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-surface-200/80 bg-surface-50/70 px-4 py-3.5 text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-400/60 hover:bg-white dark:border-white/8 dark:bg-white/4 dark:hover:bg-white/8"
                  >
                    <span className="flex items-center gap-3 font-semibold text-surface-900 dark:text-white">
                      <span className="text-primary-500 dark:text-accent-400">
                        {socialIconMap[link.icon]}
                      </span>
                      {link.platform}
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-surface-500 transition-colors group-hover:text-primary-500 dark:text-surface-400 dark:group-hover:text-accent-400">
                      {link.username}
                      {isHttp && <FaExternalLinkAlt className="text-[10px]" />}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
