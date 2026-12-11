import { FaBriefcase, FaCalendarAlt, FaCheckCircle, FaMapMarkerAlt } from 'react-icons/fa';
import { experiences } from '../../data/experience';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import SpotlightCard from '../ui/SpotlightCard';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative border-y border-surface-200/70 bg-surface-100/40 dark:border-white/6 dark:bg-white/2"
    >
      <div className="section-container">
        <Reveal>
          <SectionHeading title="Experience" subtitle="Deployment & industry log" />
        </Reveal>

        <div className="mx-auto max-w-4xl space-y-6">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delayMs={idx * 80}>
              <SpotlightCard className="group overflow-hidden rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-primary-400/40 sm:p-8">
                <div className="absolute left-0 top-0 h-1 w-full bg-linear-to-r from-primary-500 to-accent-400" />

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

                <ul className="mt-6 space-y-3">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-surface-600 dark:text-surface-300 sm:text-base"
                    >
                      <FaCheckCircle className="mt-1 shrink-0 text-sm text-accent-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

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
