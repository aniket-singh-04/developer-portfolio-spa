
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
        className="inline-flex items-center gap-2 mb-3 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase
          bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-500/20 shadow-xs"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
        {subtitle}
      </span>
      <h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold font-display tracking-tight
          text-surface-900 dark:text-white leading-tight"
      >
        {title}
      </h2>
      <div
        className={`mt-4 h-1.5 w-20 rounded-full bg-linear-to-r from-primary-500 via-primary-400 to-accent-500
          ${align === 'center' ? 'mx-auto' : ''}`}
      />
    </div>
  );
}
