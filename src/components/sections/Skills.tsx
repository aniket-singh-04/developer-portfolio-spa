import { useMemo, useState } from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { profileSkillCategoriesClean } from '../../data/profileSkills';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import SpotlightCard from '../ui/SpotlightCard';

const filterButtonClass = (active: boolean) =>
  `cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-[11px] font-semibold transition-all duration-200 sm:px-3.5 sm:py-2 sm:text-xs ${
    active
      ? 'border-primary-500/60 bg-linear-to-r from-primary-600 to-accent-500 text-white shadow-md shadow-primary-500/20'
      : 'bento-card text-surface-600 hover:border-primary-400/50 hover:text-surface-900 dark:text-surface-400 dark:hover:text-white'
  }`;

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const totalSkillsCount = useMemo(
    () => profileSkillCategoriesClean.reduce((acc, cat) => acc + cat.skills.length, 0),
    []
  );

  const visibleCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return profileSkillCategoriesClean
      .filter((cat) => selectedCategory === 'All' || cat.title === selectedCategory)
      .map((cat) => ({
        ...cat,
        skills: query
          ? cat.skills.filter(
              (skill) =>
                skill.name.toLowerCase().includes(query) ||
                cat.title.toLowerCase().includes(query)
            )
          : cat.skills,
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [searchQuery, selectedCategory]);

  const matchedSkillsCount = useMemo(
    () => visibleCategories.reduce((acc, cat) => acc + cat.skills.length, 0),
    [visibleCategories]
  );

  const isSingleCard = visibleCategories.length === 1;

  return (
    <section id="skills" className="section-container relative">
      <Reveal>
        <SectionHeading
          title="Skills & Stack"
          subtitle="Infrastructure & engineering matrix"
        />
      </Reveal>

      <Reveal delayMs={60}>
        {/* Search + Summary Bar */}
        <div className="mx-auto mb-6 flex max-w-2xl flex-col items-center gap-3 sm:flex-row">
          <div className="bento-card flex w-full flex-1 items-center gap-2.5 rounded-2xl px-4 py-2.5 focus-within:border-primary-500/60">
            <FaSearch className="shrink-0 text-xs text-surface-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter skills (e.g., Terraform, K3s, Redis, AWS)..."
              aria-label="Filter skills"
              className="w-full bg-transparent font-mono text-xs text-surface-900 placeholder:text-surface-400 focus:outline-none dark:text-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear skill search"
                className="cursor-pointer text-surface-400 transition-colors hover:text-surface-700 dark:hover:text-white"
              >
                <FaTimes className="text-xs" />
              </button>
            )}
          </div>

          <div className="bento-card shrink-0 rounded-2xl px-4 py-2.5 font-mono text-xs font-semibold text-surface-600 dark:text-surface-300">
            Showing <span className="text-primary-600 dark:text-accent-400">{matchedSkillsCount}</span> / {totalSkillsCount}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            aria-pressed={selectedCategory === 'All'}
            onClick={() => setSelectedCategory('All')}
            className={filterButtonClass(selectedCategory === 'All')}
          >
            All ({totalSkillsCount})
          </button>

          {profileSkillCategoriesClean.map((cat) => (
            <button
              key={cat.title}
              type="button"
              aria-pressed={selectedCategory === cat.title}
              onClick={() => setSelectedCategory(cat.title)}
              className={filterButtonClass(selectedCategory === cat.title)}
            >
              {cat.title} ({cat.skills.length})
            </button>
          ))}
        </div>
      </Reveal>

      {visibleCategories.length === 0 ? (
        <div className="bento-card mx-auto max-w-lg rounded-2xl p-8 text-center">
          <p className="font-mono text-sm text-surface-600 dark:text-surface-300">
            No skills matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="mt-4 cursor-pointer rounded-xl bg-primary-500/15 px-4 py-2 font-mono text-xs font-semibold text-primary-600 transition-colors hover:bg-primary-500/25 dark:text-accent-400"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          className={`mx-auto grid gap-5 ${
            isSingleCard
              ? 'max-w-2xl grid-cols-1'
              : 'max-w-7xl md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category) => {
            const Icon = category.icon;

            return (
              <SpotlightCard
                key={category.title}
                className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1 hover:border-primary-400/40"
              >
                <div className={`h-1 w-full bg-linear-to-r ${category.color}`} />

                <div className="flex items-center justify-between gap-3 px-5 pt-5">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${category.color} text-white shadow-sm`}
                    >
                      {Icon ? <Icon className="text-base" /> : category.title.slice(0, 2)}
                    </div>

                    <h3 className="font-display text-base font-bold text-surface-900 dark:text-white sm:text-lg">
                      {category.title}
                    </h3>
                  </div>

                  <span className="shrink-0 rounded-lg border border-surface-200/80 bg-surface-100/80 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-surface-500 dark:border-white/10 dark:bg-white/5 dark:text-surface-400">
                    {category.skills.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 p-5">
                  {category.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-2 rounded-xl border border-surface-200/80 bg-surface-50/90 px-3 py-1.5 text-xs font-semibold text-surface-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-400/60 hover:bg-white hover:shadow-xs dark:border-white/8 dark:bg-white/4 dark:text-surface-200 dark:hover:bg-white/8"
                      >
                        {SkillIcon && <SkillIcon className="shrink-0 text-sm text-primary-500 dark:text-accent-400" />}
                        <span>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      )}
    </section>
  );
}
