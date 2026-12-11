import { FaGraduationCap } from 'react-icons/fa';
import { profileEducation } from '../../data/profileEducation';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import SpotlightCard from '../ui/SpotlightCard';

export default function ProfileEducationSection() {
  return (
    <section id="education" className="section-container">
      <Reveal>
        <SectionHeading title="Education" subtitle="Academic foundation" />
      </Reveal>

      <div className="relative mx-auto mt-12 max-w-5xl">
        <div className="absolute bottom-6 left-4 top-6 w-0.5 bg-linear-to-b from-primary-500/50 via-accent-500/50 to-primary-500/10 md:left-1/2 md:-translate-x-1/2" />

        <div className="space-y-10">
          {profileEducation.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <Reveal key={item.id} delayMs={index * 90}>
                <div
                  className={`relative flex flex-col items-start md:flex-row md:items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <div className="absolute left-4 top-6 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-primary-500 bg-white shadow-[0_0_20px_rgba(59,130,246,0.4)] dark:bg-surface-950 md:left-1/2 md:top-1/2 md:-translate-y-1/2">
                    <div className="h-2.5 w-2.5 rounded-full bg-accent-400" />
                  </div>

                  <div
                    className={`w-full pl-12 md:w-1/2 ${
                      isEven ? 'md:pl-12 md:pr-0' : 'md:pl-0 md:pr-12'
                    }`}
                  >
                    <SpotlightCard className="group overflow-hidden rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-primary-400/50">
                      <div className="absolute left-0 top-0 h-1 w-full bg-linear-to-r from-primary-500 to-accent-400 opacity-75 transition-opacity group-hover:opacity-100" />

                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-block rounded-full border border-primary-500/20 bg-primary-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-primary-600 dark:text-accent-400">
                          {item.duration}
                        </span>

                        {item.grade && (
                          <span className="inline-block rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                            {item.grade}
                          </span>
                        )}
                      </div>

                      <h3 className="mb-1.5 font-display text-xl font-bold leading-tight text-surface-900 dark:text-white">
                        {item.degree}
                      </h3>

                      <div className="mb-3 flex flex-wrap items-center gap-2 text-sm font-medium text-surface-600 dark:text-surface-300">
                        <FaGraduationCap className="text-primary-500" />
                        <span>{item.institution}</span>
                      </div>

                      <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-accent-400">
                        {item.specialization}
                      </p>

                      <p className="text-sm leading-relaxed text-surface-600 dark:text-surface-400">
                        {item.description}
                      </p>
                    </SpotlightCard>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
