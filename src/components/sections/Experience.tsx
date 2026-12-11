import { FaBriefcase, FaCalendarAlt, FaCheckCircle, FaMapMarkerAlt } from 'react-icons/fa';
import { experiences } from '../../data/experience';
import SectionHeading from '../ui/SectionHeading';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative border-y border-surface-200/80 bg-surface-100/50 dark:border-surface-800/80 dark:bg-surface-900/40"
    >
      <div className="section-container">
        <SectionHeading title="Experience" subtitle="Hands-on cloud & industry work" />

        <div className="mx-auto max-w-4xl space-y-6">
          {experiences.map((exp) => (
            <article
              key={exp.id}
              className="group relative overflow-hidden rounded-3xl border border-surface-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary-400/50 hover:shadow-xl dark:border-surface-800 dark:bg-surface-900/80 sm:p-8"
            >
              <div className="absolute left-0 top-0 h-1.5 w-full bg-linear-to-r from-primary-500 via-primary-400 to-accent-500" />

              <div className="flex flex-col justify-between gap-4 border-b border-surface-100 pb-6 dark:border-surface-800 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary-500/15 to-accent-500/15 text-primary-600 ring-1 ring-primary-500/20 dark:text-primary-400">
                    <FaBriefcase className="text-xl" />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl font-bold text-surface-900 dark:text-white sm:text-2xl">
                        {exp.role}
                      </h3>
                      {exp.employmentType && (
                        <span className="rounded-full border border-primary-500/25 bg-primary-500/10 px-3 py-0.5 text-xs font-semibold text-primary-600 dark:text-primary-400">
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
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-surface-200 bg-surface-100 px-3 py-1 dark:border-surface-700 dark:bg-surface-800">
                    <FaCalendarAlt className="text-primary-500" />
                    {exp.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-1">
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
                    <FaCheckCircle className="mt-1 shrink-0 text-sm text-primary-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {exp.techStack && exp.techStack.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2 border-t border-surface-100 pt-5 dark:border-surface-800">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-surface-200/80 bg-surface-50 px-3 py-1 font-mono text-xs font-medium text-surface-700 dark:border-surface-700 dark:bg-surface-800 dark:text-surface-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
