import { motion } from 'framer-motion'
import SectionHeading from './ui/SectionHeading'
import { benefits } from '../data/content'

const numberLabels = ['01', '02', '03', '04']

export default function WhyChooseUs() {
  return (
    <section id="nosotros" className="scroll-mt-20 relative overflow-hidden bg-brand-navy py-24 sm:py-32">
      {/* Industrial grid overlay */}
      <div className="grid-pattern absolute inset-0 opacity-100" />
      <div className="noise-texture absolute inset-0 opacity-60" />

      {/* Glow accent */}
      <div className="pointer-events-none absolute -right-32 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-brand-red/8 blur-[120px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-brand-slate/40 blur-[80px]" />

      <div className="section-container relative z-10">
        <SectionHeading
          light
          eyebrow="Ventajas"
          title="¿Por qué elegirnos?"
          subtitle="Más que una ferretería: un aliado local con experiencia, stock amplio y trato directo."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-2xl border border-white/8 bg-white/4 p-7 backdrop-blur-sm transition-all duration-400 hover:border-brand-red/40 hover:bg-white/8 hover:-translate-y-1"
              >
                {/* Number watermark */}
                <span className="absolute right-5 top-4 font-display text-6xl font-extrabold text-white/5 leading-none select-none transition-colors group-hover:text-brand-red/10">
                  {numberLabels[index]}
                </span>

                {/* Icon */}
                <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-xl bg-brand-red/15 text-brand-red ring-1 ring-brand-red/25 transition-all duration-300 group-hover:bg-brand-red group-hover:text-white group-hover:scale-110 group-hover:ring-brand-red/60">
                  <Icon size={24} strokeWidth={1.75} />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-extrabold uppercase tracking-wide text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                  {benefit.description}
                </p>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 h-0.5 w-0 origin-left rounded-full bg-brand-red transition-all duration-500 group-hover:w-full" />
              </motion.div>
            )
          })}
        </div>

        {/* Bottom divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-20 h-px origin-left bg-gradient-to-r from-brand-red via-white/20 to-transparent"
        />
      </div>
    </section>
  )
}
