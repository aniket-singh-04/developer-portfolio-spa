import { useState } from 'react';
import { profileSkillCategoriesClean } from '../../data/profileSkills';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import SpotlightCard from '../ui/SpotlightCard';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const visibleCategories =
    selectedCategory === 'All'
      ? profileSkillCategoriesClean
      : profileSkillCategoriesClean.filter((cat) => cat.title === selectedCategory);

  return (
    <section id="skills" className="section-container relative">
      <Reveal>
        <SectionHeading
          title="Skills & Stack"
          subtitle="Infrastructure & engineering matrix"
        />
      </Reveal>

      <Reveal delayMs={60}>
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {['All', ...profileSkillCategoriesClean.map((cat) => cat.title)].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSelectedCategory(tab)}
              className={`cursor-pointer rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold transition-all duration-200 ${
                selectedCategory === tab
                  ? 'border-primary-500/60 bg-linear-to-r from-primary-600 to-accent-500 text-white shadow-md shadow-primary-500/20'
                  : 'bento-card text-surface-600 hover:border-primary-400/50 hover:text-surface-900 dark:text-surface-400 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
        {visibleCategories.map((category, idx) => {
          const Icon = category.icon;
          const isWide =
            selectedCategory === 'All' &&
            idx === visibleCategories.length - 1 &&
            visibleCategories.length % 2 === 1;

          return (
            <Reveal
              key={category.title}
              delayMs={idx * 50}
              className={isWide ? 'md:col-span-2' : ''}
            >
              <SpotlightCard className="group h-full overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1 hover:border-primary-400/40">
                <div className={`h-1 w-full bg-linear-to-r ${category.color}`} />

                <div className="flex items-center justify-between gap-3 px-6 pt-5">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br ${category.color} text-white shadow-sm`}
                    >
                      {Icon ? <Icon className="text-base" /> : category.title.slice(0, 2)}
                    </div>

                    <h3 className="font-display text-lg font-bold text-surface-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>

                  <span className="rounded-lg border border-surface-200/80 bg-surface-100/80 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-surface-500 dark:border-white/10 dark:bg-white/5 dark:text-surface-400">
                    {category.skills.length} tools
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 p-6">
                  {category.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-2 rounded-xl border border-surface-200/80 bg-surface-50/90 px-3 py-2 text-xs font-semibold text-surface-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-400/60 hover:bg-white hover:shadow-xs dark:border-white/8 dark:bg-white/4 dark:text-surface-200 dark:hover:bg-white/8 sm:text-sm"
                      >
                        {SkillIcon && <SkillIcon className="text-sm text-primary-500 dark:text-accent-400" />}
                        <span>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
