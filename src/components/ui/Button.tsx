import { FaDownload } from 'react-icons/fa';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  children: ReactNode;
  icon?: ReactNode;
  download?: boolean;
}

export default function Button({
  href = '#',
  variant = 'primary',
  children,
  icon,
  download,
  className,
  rel,
  target,
  ...rest
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2.5 font-semibold rounded-xl transition-all duration-300 active:scale-[0.98]';
  const variants: Record<string, string> = {
    primary:
      'px-6 py-3 bg-linear-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary-500/35 hover:from-primary-500 hover:to-accent-500',
    secondary:
      'px-5 py-3 bg-white/80 dark:bg-surface-800/80 backdrop-blur-md text-surface-900 dark:text-white border border-surface-200 dark:border-surface-700 shadow-sm hover:-translate-y-0.5 hover:border-primary-400/60 hover:shadow-md',
    ghost:
      'px-3.5 py-2 text-surface-700 dark:text-surface-300 hover:text-primary-500 hover:bg-surface-100/70 dark:hover:bg-surface-800/70',
  };

  return (
    <a
      href={href}
      {...rest}
      download={download}
      target={target}
      rel={rel ?? (href.startsWith('http') ? 'noopener noreferrer' : undefined)}
      className={`${base} ${variants[variant]} ${className ?? ''} focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-300/30`.trim()}
    >
      {icon ?? (download ? <FaDownload /> : null)}
      <span>{children}</span>
    </a>
  );
}
