import {
  FaAward,
  FaBriefcase,
  FaCalendarAlt,
  FaCheckCircle,
  FaFilePdf,
  FaMapMarkerAlt,
  FaNetworkWired,
  FaServer,
  FaShieldAlt,
} from 'react-icons/fa';
import { experiences } from '../../data/experience';
import { profileCertificates } from '../../data/profileEducation';
import { getSafeUrl } from '../../utils/safeUrl';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import SpotlightCard from '../ui/SpotlightCard';

const infrastructureScope = [
  {
    icon: <FaNetworkWired className="text-sm text-sky-500" />,
    tag: 'NETWORK',
    label: 'Custom AWS VPC',
    detail: 'Public & private subnets, Internet Gateway, route tables',
  },
  {
    icon: <FaServer className="text-sm text-indigo-500" />,
    tag: 'COMPUTE',
    label: 'Ubuntu EC2 & SSH',
    detail: 'Provisioned instances, security groups & SSH access controls',
  },
  {
    icon: <FaShieldAlt className="text-sm text-emerald-500" />,
    tag: 'SECURITY',
    label: 'Least-Privilege IAM',
    detail: 'IAM users, groups, policies, and scoped EC2 instance roles',
  },
  {
    icon: <FaCheckCircle className="text-sm text-cyan-500" />,
    tag: 'QA / HANDOVER',
    label: 'Verified Connectivity',
    detail: 'Validated reachability, SSH routing & infrastructure handover',
  },
];

export default function Experience() {
  const ewbCert = profileCertificates.find((c) => c.id === 1);
  const safeEwbPdf = getSafeUrl(ewbCert?.documentUrl);

  return (
    <section
      id="experience"
      className="relative border-y border-surface-200/70 bg-surface-100/40 dark:border-white/6 dark:bg-white/2"
    >
      <div className="section-container">
        <Reveal>
          <SectionHeading title="Experience" subtitle="Cloud & industry deployment log" />
        </Reveal>

        <div className="mx-auto max-w-5xl space-y-6">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delayMs={idx * 80}>
              <SpotlightCard className="group overflow-hidden rounded-3xl p-5 sm:p-8">
                <div className="absolute left-0 top-0 h-1 w-full bg-linear-to-r from-primary-500 to-accent-400" />

                {/* Top Header */}
                <div className="flex flex-col justify-between gap-4 border-b border-surface-200/70 pb-6 dark:border-white/8 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary-500/25 bg-primary-500/10 text-primary-600 dark:text-accent-400">
                      <FaBriefcase className="text-lg" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-xl font-bold text-surface-900 dark:text-white sm:text-2xl">
                          {exp.role}
                        </h3>
                        {exp.employmentType && (
                          <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                            {exp.employmentType}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-base font-medium text-surface-700 dark:text-surface-300">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5 text-xs font-medium text-surface-500 dark:text-surface-400 sm:flex-col sm:items-end sm:gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-surface-200/80 bg-surface-100 px-3 py-1 font-mono text-[11px] dark:border-white/10 dark:bg-white/5">
                      <FaCalendarAlt className="text-primary-500" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-1 font-mono text-[11px]">
                      <FaMapMarkerAlt className="text-accent-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Split Body: Subsystem Matrix + Bullet Log */}
                <div className="mt-6 grid gap-6 lg:grid-cols-12">
                  <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:col-span-7">
                    {infrastructureScope.map((scope) => (
                      <div
                        key={scope.tag}
                        className="rounded-2xl border border-surface-200/80 bg-surface-50/90 p-4 transition-colors hover:border-primary-400/50 dark:border-white/8 dark:bg-white/4"
                      >
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-surface-500 dark:text-surface-400">
                            {scope.icon}
                            {scope.tag}
                          </span>
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        </div>
                        <h4 className="font-display text-sm font-bold text-surface-900 dark:text-white">
                          {scope.label}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-surface-600 dark:text-surface-400">
                          {scope.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-surface-200/80 bg-surface-50/70 p-4 sm:p-5 dark:border-white/8 dark:bg-black/25 lg:col-span-5">
                    <div>
                      <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary-600 dark:text-accent-400">
                        Verified Deliverables
                      </div>
                      <ul className="space-y-2.5">
                        {exp.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-surface-600 dark:text-surface-300 sm:text-sm"
                          >
                            <FaCheckCircle className="mt-1 shrink-0 text-xs text-emerald-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {ewbCert && (
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-surface-200/80 pt-4 dark:border-white/8">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-surface-600 dark:text-surface-300">
                          <FaAward className="text-amber-500" />
                          ID: {ewbCert.credentialId}
                        </span>
                        {safeEwbPdf && (
                          <a
                            href={safeEwbPdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-600 transition-colors hover:bg-emerald-500/20 dark:text-emerald-400"
                          >
                            <FaFilePdf className="text-[10px]" />
                            Certificate PDF
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {exp.techStack && exp.techStack.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-surface-200/70 pt-5 dark:border-white/8">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-surface-200/80 bg-surface-50 px-3 py-1 font-mono text-xs font-medium text-surface-700 dark:border-white/10 dark:bg-white/5 dark:text-surface-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
