import { useEffect, useState } from 'react';
import { FaBars, FaMoon, FaSun, FaTerminal, FaTimes } from 'react-icons/fa';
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
  const [isScrolled, setIsScrolled] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMobileOpen]);

  const handleNavClick = (href: string) => {
    setIsMobileOpen(false);
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const focusTerminal = () => {
    setIsMobileOpen(false);
    const home = document.querySelector('#home');
    home?.scrollIntoView({ behavior: 'smooth' });
    window.dispatchEvent(new CustomEvent('focus-terminal'));
  };

  return (
    <>
      <header className="fixed left-0 top-0 z-50 w-full px-3 pt-3 sm:px-6 lg:px-8">
        <div
          className={`bento-card mx-auto flex h-15 max-w-7xl items-center justify-between rounded-2xl px-3.5 transition-all duration-300 sm:px-5 ${
            isScrolled
              ? 'border-primary-500/20 shadow-lg shadow-slate-950/10 dark:shadow-black/50'
              : ''
          }`}
        >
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
            <div className="hidden sm:block lg:hidden xl:block">
              <span className="font-display text-base font-bold tracking-tight text-surface-900 dark:text-white">
                {personalInfo.name.split(' ')[0]}
                <span className="text-accent-500">.</span>tech
              </span>
              <span className="ml-2 hidden rounded-md border border-emerald-500/25 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase text-emerald-600 dark:text-emerald-400 2xl:inline-block">
                v2.6
              </span>
            </div>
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
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 xl:px-3 xl:text-[13px] ${
                    isActive
                      ? 'bg-white text-primary-600 shadow-xs dark:bg-surface-800 dark:text-white'
                      : 'text-surface-600 hover:text-surface-900 dark:text-surface-400 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={focusTerminal}
              title="Open interactive terminal (Ctrl+K)"
              aria-label="Jump to interactive terminal"
              className="hidden h-9 items-center gap-1.5 rounded-xl border border-surface-200/80 bg-surface-100/80 px-2.5 font-mono text-[11px] font-semibold text-surface-700 transition hover:border-primary-400/50 hover:text-primary-600 dark:border-white/10 dark:bg-white/5 dark:text-surface-300 dark:hover:text-accent-400 md:inline-flex"
            >
              <FaTerminal className="text-[11px] text-accent-500" />
              <span className="hidden xl:inline">Shell</span>
              <kbd className="rounded bg-surface-200/80 px-1 py-0.5 text-[9px] text-surface-500 dark:bg-white/10 dark:text-surface-400">
                ⌘K
              </kbd>
            </button>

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
              aria-expanded={isMobileOpen}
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
            className="fixed inset-0 z-40 bg-black/55 backdrop-blur-sm"
          />

          <div className="fixed right-0 top-0 z-50 flex h-full w-[min(20rem,85vw)] flex-col justify-between overflow-y-auto border-l border-surface-200/60 bg-white/95 p-5 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-surface-950/95">
            <div className="mt-14 flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-primary-500/12 text-primary-600 dark:text-accent-400'
                        : 'text-surface-600 hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-accent-500" />}
                  </a>
                );
              })}

              <button
                type="button"
                onClick={focusTerminal}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-surface-200 bg-surface-100 px-4 py-2.5 font-mono text-xs font-semibold text-surface-800 dark:border-white/10 dark:bg-white/5 dark:text-surface-200"
              >
                <FaTerminal className="text-accent-500" />
                Open Interactive Shell
              </button>
            </div>

            <div className="border-t border-surface-200/70 pt-4 text-xs text-surface-400 dark:border-white/10">
              © {new Date().getFullYear()} {personalInfo.name}
            </div>
          </div>
        </>
      )}
    </>
  );
}
