import { useState } from 'react';
import { FaBars, FaDownload, FaMoon, FaSun, FaTimes } from 'react-icons/fa';
import { navLinks, personalInfo } from '../../data/personal';
import { useActiveSection } from '../../hooks/useActiveSection';

interface ProfileNavbarCleanProps {
  isDark: boolean;
  toggleDark: () => void;
}

const sectionIds = navLinks.map((link) => link.href.replace('#', ''));

export default function ProfileNavbarClean({
  isDark,
  toggleDark,
}: ProfileNavbarCleanProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  const handleNavClick = (href: string) => {
    setIsMobileOpen(false);
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className="fixed left-0 top-0 z-50 h-16 w-full border-b border-surface-200/70 bg-white/80 backdrop-blur-xl dark:border-surface-800/80 dark:bg-surface-950/80">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              handleNavClick('#home');
            }}
            className="group flex items-center gap-2.5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-primary-500 to-accent-500 font-display text-lg font-bold text-white shadow-md shadow-primary-500/20 transition-transform duration-300 group-hover:scale-105">
              AS
            </div>
            <span className="hidden font-display text-lg font-bold text-surface-900 dark:text-white sm:block">
              {personalInfo.name.split(' ')[0]}
              <span className="text-primary-500">.</span>tech
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 rounded-full border border-surface-200/80 bg-surface-100/70 p-1 backdrop-blur-md dark:border-surface-800 dark:bg-surface-900/70 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-primary-600 shadow-xs dark:bg-surface-800 dark:text-primary-400'
                      : 'text-surface-600 hover:text-surface-900 dark:text-surface-400 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.resumeLink}
              download
              className="hidden items-center gap-2 rounded-xl border border-primary-500/25 bg-primary-500/10 px-3.5 py-2 text-xs font-semibold text-primary-600 transition-all hover:bg-primary-500 hover:text-white dark:text-primary-400 dark:hover:text-white xl:inline-flex"
            >
              <FaDownload className="text-[11px]" />
              Resume
            </a>

            <button
              type="button"
              onClick={toggleDark}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-surface-200/80 bg-surface-100/80 transition hover:border-primary-400/50 hover:bg-surface-200 dark:border-surface-800 dark:bg-surface-800/80 dark:hover:bg-surface-700"
            >
              {isDark ? <FaSun className="text-amber-400" /> : <FaMoon className="text-primary-500" />}
            </button>

            <button
              type="button"
              onClick={() => setIsMobileOpen((open) => !open)}
              aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-surface-200/80 bg-surface-100/80 transition hover:bg-surface-200 dark:border-surface-800 dark:bg-surface-800/80 dark:hover:bg-surface-700 lg:hidden"
            >
              {isMobileOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </header>

      <div className="h-16" />

      {isMobileOpen && (
        <>
          <div
            onClick={() => setIsMobileOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          />

          <div className="fixed right-0 top-0 z-50 h-full w-72 border-l border-surface-200/50 bg-white/85 p-4 shadow-2xl backdrop-blur-xl dark:border-surface-700/50 dark:bg-surface-900/85">
            <div className="mt-16 flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`group relative rounded-xl px-4 py-3 text-base font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-primary-500/10 text-primary-600 dark:text-primary-400'
                        : 'text-surface-600 hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800'
                    }`}
                  >
                    <span
                      className={`absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full transition-all duration-300 ${
                        isActive ? 'bg-primary-500' : 'bg-transparent group-hover:bg-surface-300'
                      }`}
                    />
                    {link.label}
                  </a>
                );
              })}
            </div>

            <div className="absolute bottom-6 left-6 right-6 text-sm text-surface-400">
              Copyright {new Date().getFullYear()} {personalInfo.name}
            </div>
          </div>
        </>
      )}
    </>
  );
}
