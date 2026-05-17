export default function Logo({ className = '', light = false, size = 'md' }) {
  const sizes = {
    sm: { box: 'h-9 w-9 text-base', title: 'text-lg', sub: 'text-[10px]' },
    md: { box: 'h-11 w-11 text-xl', title: 'text-xl', sub: 'text-xs' },
    lg: { box: 'h-14 w-14 text-2xl', title: 'text-2xl', sub: 'text-sm' },
  }
  const s = sizes[size] || sizes.md

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Icon block with diagonal stripe */}
      <div
        className={`relative flex shrink-0 items-center justify-center rounded-lg font-display font-extrabold tracking-tighter overflow-hidden ${s.box} ${
          light ? 'bg-brand-red text-white' : 'bg-brand-navy text-white'
        }`}
      >
        {/* Diagonal shine */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
        <span className="relative z-10">FT</span>
      </div>

      <div className="leading-tight">
        <p
          className={`font-display font-bold uppercase tracking-wide ${s.title} ${
            light ? 'text-white' : 'text-brand-navy'
          }`}
        >
          Ferretodo
        </p>
        <p
          className={`font-semibold uppercase tracking-[0.22em] ${s.sub} ${
            light ? 'text-white/60' : 'text-brand-red'
          }`}
        >
          Cartago
        </p>
      </div>
    </div>
  )
}
