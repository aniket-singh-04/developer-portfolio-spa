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
      <header className="fixed left-0 top-0 z-50 w-full px-3 pt-3 sm:px-6 lg:px-8">
        <div className="bento-card mx-auto flex h-15 max-w-7xl items-center justify-between rounded-2xl px-3.5 sm:px-5">
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              handleNavClick('#home');
            }}
            className="group flex items-center gap-2.5"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-primary-500 to-accent-500 font-display text-sm font-bold text-white shadow-md shadow-primary-500/20 transition-transform duration-300 group-hover:scale-105">
              AS
            </div>
            <span className="hidden font-display text-base font-bold tracking-tight text-surface-900 dark:text-white sm:block">
              {personalInfo.name.split(' ')[0]}
              <span className="text-accent-500">.</span>tech
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 rounded-xl border border-surface-200/70 bg-surface-100/60 p-1 dark:border-white/8 dark:bg-white/4 lg:flex"
          >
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
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 xl:text-sm ${
                    isActive
                      ? 'bg-white text-primary-600 shadow-xs dark:bg-surface-800 dark:text-white'
                      : 'text-surface-600 hover:text-surface-900 dark:text-surface-400 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={personalInfo.resumeLink}
              download
              className="hidden items-center gap-1.5 rounded-xl bg-linear-to-r from-primary-600 to-accent-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-primary-500/20 transition-all hover:opacity-95 xl:inline-flex"
            >
              <FaDownload className="text-[11px]" />
              Resume
            </a>

            <button
              type="button"
              onClick={toggleDark}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-surface-200/80 bg-surface-100/80 transition hover:border-primary-400/50 hover:bg-surface-200 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
            >
              {isDark ? <FaSun className="text-sm text-amber-400" /> : <FaMoon className="text-sm text-primary-500" />}
            </button>

            <button
              type="button"
              onClick={() => setIsMobileOpen((open) => !open)}
              aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-surface-200/80 bg-surface-100/80 transition hover:bg-surface-200 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 lg:hidden"
            >
              {isMobileOpen ? <FaTimes className="text-sm" /> : <FaBars className="text-sm" />}
            </button>
          </div>
        </div>
      </header>

      <div className="h-20" />

      {isMobileOpen && (
        <>
          <div
            onClick={() => setIsMobileOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          />

          <div className="fixed right-0 top-0 z-50 h-full w-72 border-l border-surface-200/60 bg-white/95 p-5 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-surface-950/95">
            <div className="mt-14 flex flex-col gap-1.5">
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
                    className={`rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-primary-500/12 text-primary-600 dark:text-accent-400'
                        : 'text-surface-600 hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <a
                href={personalInfo.resumeLink}
                download
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-primary-600 to-accent-500 px-4 py-3 text-sm font-semibold text-white"
              >
                <FaDownload className="text-xs" />
                Download Resume
              </a>
            </div>

            <div className="absolute bottom-6 left-6 right-6 text-xs text-surface-400">
              © {new Date().getFullYear()} {personalInfo.name}
            </div>
          </div>
        </>
      )}
    </>
  );
}
