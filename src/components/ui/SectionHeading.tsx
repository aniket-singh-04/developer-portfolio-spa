
interface SectionHeadingProps {
  title: string;
  subtitle: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({ title, subtitle, align = 'center' }: SectionHeadingProps) {
  return (
    <div
      className={`mb-14 ${align === 'center' ? 'text-center' : 'text-left'}`}
    >
      <span
        className="inline-flex items-center gap-2 mb-3.5 px-3.5 py-1 rounded-full font-mono text-[11px] font-semibold tracking-[0.16em] uppercase
          bg-primary-500/10 text-primary-600 dark:text-accent-400 border border-primary-500/20"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
        {subtitle}
      </span>
      <h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold font-display tracking-tight
          text-surface-900 dark:text-white leading-tight"
      >
        {title}
      </h2>
      <div
        className={`mt-4 h-1 w-16 rounded-full bg-linear-to-r from-primary-500 to-accent-400
          ${align === 'center' ? 'mx-auto' : ''}`}
      />
    </div>
  );
}
