import { FaDownload } from 'react-icons/fa';
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { getSafeUrl } from '../../utils/safeUrl';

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
  const safeHref = getSafeUrl(href) ?? '#';
  const requiresRelHardening = target === '_blank' || safeHref.startsWith('http');
  const computedRel = rel ?? (requiresRelHardening ? 'noopener noreferrer' : undefined);

  const base =
    'inline-flex items-center justify-center gap-2.5 font-semibold rounded-xl transition-all duration-300 active:scale-[0.98]';
  const variants: Record<string, string> = {
    primary:
      'px-6 py-3 bg-linear-to-r from-primary-600 via-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary-500/30',
    secondary:
      'px-5 py-3 bento-card text-surface-900 dark:text-white hover:-translate-y-0.5 hover:border-primary-400/50',
    ghost:
      'px-3.5 py-2 text-surface-700 dark:text-surface-300 hover:text-primary-500 hover:bg-surface-100/70 dark:hover:bg-surface-800/70',
  };

  return (
    <a
      href={safeHref}
      {...rest}
      download={download}
      target={target}
      rel={computedRel}
      className={`${base} ${variants[variant]} ${className ?? ''} focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-300/30`.trim()}
    >
      {icon ?? (download ? <FaDownload /> : null)}
      <span>{children}</span>
    </a>
  );
}
