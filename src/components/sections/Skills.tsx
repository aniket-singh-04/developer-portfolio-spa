import { useState } from 'react';
import { profileSkillCategoriesClean } from '../../data/profileSkills';
import SectionHeading from '../ui/SectionHeading';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const visibleCategories =
    selectedCategory === 'All'
      ? profileSkillCategoriesClean
      : profileSkillCategoriesClean.filter((cat) => cat.title === selectedCategory);

  return (
    <section id="skills" className="section-container relative">
      <SectionHeading
        title="Skills & Tools"
        subtitle="Technologies I work with"
      />

      <div className="mb-10 flex flex-wrap justify-center gap-2.5">
        {['All', ...profileSkillCategoriesClean.map((cat) => cat.title)].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setSelectedCategory(tab)}
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
              selectedCategory === tab
                ? 'border-primary-500 bg-linear-to-r from-primary-600 to-primary-500 text-white shadow-md shadow-primary-500/20'
                : 'border-surface-200 bg-white/80 text-surface-600 hover:border-primary-400/50 hover:text-surface-900 dark:border-surface-800 dark:bg-surface-900/70 dark:text-surface-400 dark:hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        {visibleCategories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.title}
              className="group relative overflow-hidden rounded-2xl border border-surface-200/80 bg-white/80 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary-400/40 hover:shadow-xl dark:border-surface-800 dark:bg-surface-900/60"
            >
              {/* Top gradient strip */}
              <div className={`h-1.5 w-full bg-linear-to-r ${category.color}`} />

              {/* Header */}
              <div className="flex items-center justify-between gap-3 px-6 pt-5">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br ${category.color} text-white shadow-md`}
                  >
                    {Icon ? <Icon className="text-lg" /> : category.title.slice(0, 2)}
                  </div>

                  <h3 className="font-display text-lg font-bold text-surface-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                <span className="rounded-full border border-surface-200/80 bg-surface-100/80 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-surface-500 dark:border-surface-700 dark:bg-surface-800 dark:text-surface-400">
                  {category.skills.length}
                </span>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2.5 p-6">
                {category.skills.map((skill) => {
                  const SkillIcon = skill.icon;

                  return (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2 rounded-xl border border-surface-200/80 bg-surface-50/90 px-3 py-2 text-sm font-medium text-surface-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-400/60 hover:bg-white hover:shadow-sm dark:border-surface-700/80 dark:bg-surface-800/80 dark:text-surface-200 dark:hover:bg-surface-800"
                    >
                      {SkillIcon && <SkillIcon className="text-base text-primary-500" />}
                      <span>{skill.name}</span>
                    </div>
                  );
                })}
              </div>

              {/* Hover glow */}
              <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-transparent via-transparent to-primary-500/5 opacity-0 transition duration-500 group-hover:opacity-100" />
            </div>
          );
        })}
      </div>
    </section>
  );
}
