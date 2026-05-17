import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import { categories } from '../data/content'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
}
const itemAnim = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

const accentColors = [
  'from-blue-600/20 to-brand-navy',
  'from-cyan-600/20 to-brand-navy',
  'from-yellow-500/20 to-brand-navy',
  'from-rose-600/20 to-brand-navy',
  'from-orange-600/20 to-brand-navy',
  'from-green-600/20 to-brand-navy',
]

export default function Categories() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="categorias" className="scroll-mt-20 bg-white py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="Catálogo"
          title="Encuentra lo que necesitas"
          subtitle="Categorías principales con inventario actualizado para tu obra, hogar o taller."
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {categories.map(({ icon: Icon, title, description, items }, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.article
                key={title}
                variants={itemAnim}
                className={`group relative overflow-hidden rounded-2xl bg-white card-glow cursor-pointer transition-all duration-400 hover:card-glow-hover ${isOpen ? 'ring-2 ring-brand-red ring-offset-2' : 'hover:-translate-y-2'}`}
                onClick={() => setOpenIndex(isOpen ? null : i)}
              >
                {/* Background gradient on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${accentColors[i]} opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${isOpen ? 'opacity-100' : ''}`}
                />

                {/* Top accent bar */}
                <div className={`absolute top-0 left-0 right-0 h-0.5 origin-left bg-brand-red transition-transform duration-500 ${isOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />

                {/* Corner decoration */}
                <div className={`absolute -right-8 -top-8 h-28 w-28 rounded-full bg-brand-red/5 transition-all duration-500 ${isOpen ? 'scale-150 bg-brand-red/10' : 'group-hover:scale-150 group-hover:bg-brand-red/10'}`} />

                <div className="relative p-7">
                  {/* Icon */}
                  <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-xl text-white shadow-lg transition-all duration-300 ${isOpen ? 'bg-brand-red scale-110 shadow-brand-red/30' : 'bg-brand-navy group-hover:bg-brand-red group-hover:scale-110 group-hover:shadow-brand-red/30'}`}>
                    <Icon size={26} strokeWidth={1.8} />
                  </div>

                  {/* Text */}
                  <h3 className="font-display text-2xl font-extrabold uppercase tracking-wide text-brand-navy">
                    {title}
                  </h3>
                  <p className="mt-2.5 leading-relaxed text-brand-muted text-[15px]">
                    {description}
                  </p>

                  <AnimatePresence>
                    {isOpen && items && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 overflow-hidden border-t border-brand-navy/10"
                      >
                        <ul className="mt-4 space-y-2">
                          {items.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm font-semibold text-brand-navy/80">
                              <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* CTA link */}
                  <div className={`mt-6 flex items-center justify-between gap-1.5 text-sm font-bold uppercase tracking-wide text-brand-red transition-all duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                    <span className="flex items-center gap-1">
                      {isOpen ? 'Cerrar' : 'Ver productos'}
                    </span>
                    <ChevronDown size={18} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </div>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
