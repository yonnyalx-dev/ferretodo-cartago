const variants = {
  primary:
    'bg-brand-red text-white hover:bg-brand-red-dark shadow-lg shadow-brand-red/30 hover:shadow-brand-red/50 hover:-translate-y-0.5',
  secondary:
    'border-2 border-white/80 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-brand-navy hover:-translate-y-0.5',
  outline:
    'border-2 border-brand-navy/15 bg-white text-brand-navy hover:border-brand-red hover:text-brand-red hover:-translate-y-0.5',
  whatsapp:
    'bg-[#25D366] text-white hover:bg-[#1ebe57] shadow-lg shadow-[#25D366]/35 hover:shadow-[#25D366]/55 hover:-translate-y-0.5',
  ghost:
    'bg-transparent text-white/80 hover:text-white hover:bg-white/10',
}

const sizes = {
  sm:  'px-4 py-2 text-sm gap-1.5',
  md:  'px-6 py-3 text-base gap-2',
  lg:  'px-8 py-4 text-lg font-bold gap-2.5',
  xl:  'px-10 py-5 text-xl font-bold gap-3',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  ...props
}) {
  const classes = `
    inline-flex items-center justify-center font-semibold rounded-xl
    transition-all duration-300 active:scale-[0.97] cursor-pointer
    ${variants[variant] ?? variants.primary}
    ${sizes[size] ?? sizes.md}
    ${className}
  `.replace(/\s+/g, ' ').trim()

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
