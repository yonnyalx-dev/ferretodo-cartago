export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
  center = false,
  className = '',
}) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''} ${className}`}>
      {eyebrow && (
        <div className={`mb-4 inline-flex items-center gap-3 ${center ? 'justify-center w-full' : ''}`}>
          {/* Left accent line */}
          <span
            className={`h-px w-8 shrink-0 rounded-full ${light ? 'bg-brand-red' : 'bg-brand-red'}`}
          />
          <span
            className={`text-xs font-bold uppercase tracking-[0.2em] ${
              light ? 'text-brand-red' : 'text-brand-red'
            }`}
          >
            {eyebrow}
          </span>
          <span
            className={`h-px w-8 shrink-0 rounded-full ${light ? 'bg-brand-red/40' : 'bg-brand-red/30'}`}
          />
        </div>
      )}

      <h2
        className={`font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-wide sm:text-5xl lg:text-6xl ${
          light ? 'text-white' : 'text-brand-navy'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-5 max-w-2xl text-lg leading-relaxed ${center ? 'mx-auto' : ''} ${
            light ? 'text-white/65' : 'text-brand-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
