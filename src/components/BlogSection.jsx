import { motion } from 'framer-motion'
import { Play, ArrowRight, Lightbulb, Video, BookOpen, Wrench } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import SmartImage from './ui/SmartImage'
import { blogPosts } from '../data/content'

const typeConfig = {
  Tip:        { class: 'bg-brand-red text-white',          icon: Lightbulb },
  Reel:       { class: 'bg-white text-brand-navy',         icon: Video },
  Consejo:    { class: 'bg-amber-400 text-brand-navy',     icon: BookOpen },
  Herramienta:{ class: 'bg-brand-slate text-white',        icon: Wrench },
}

export default function BlogSection() {
  return (
    <section id="recursos" className="scroll-mt-20 bg-brand-light py-24 sm:py-32">
      <div className="section-container">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12">
          <SectionHeading
            eyebrow="Centro de recursos"
            title="Tips, reels y consejos"
            subtitle="Guías rápidas, errores comunes y herramientas que marcan la diferencia."
            className="mb-0"
          />
          <div className="shrink-0">
            <span className="badge-pill">
              Nuevo contenido cada semana
            </span>
          </div>
        </div>

        {/* Featured post (first card big) + 3 smaller */}
        <div className="grid gap-6 lg:grid-cols-5 lg:grid-rows-2">

          {/* Featured card */}
          {blogPosts[0] && (
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl bg-brand-navy lg:col-span-3 lg:row-span-2 cursor-pointer"
            >
              {/* Background image */}
              <SmartImage
                src={blogPosts[0].image}
                alt={blogPosts[0].title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                fallbackClassName={`absolute inset-0 bg-gradient-to-br ${blogPosts[0].accent}`}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-deep/95 via-brand-navy/50 to-transparent" />

              {/* Type badge */}
              {(() => {
                const cfg = typeConfig[blogPosts[0].type] ?? typeConfig.Tip
                const TypeIcon = cfg.icon
                return (
                  <span className={`absolute top-5 left-5 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider ${cfg.class}`}>
                    <TypeIcon size={12} />
                    {blogPosts[0].type}
                  </span>
                )
              })()}

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <h3 className="font-display text-3xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-4xl">
                  {blogPosts[0].title}
                </h3>
                <p className="mt-3 text-white/70 leading-relaxed">{blogPosts[0].description}</p>
                <button
                  type="button"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white transition-all hover:bg-brand-red-dark hover:-translate-y-0.5"
                >
                  Ver más <ArrowRight size={16} />
                </button>
              </div>

              {/* Play overlay for videos */}
              {blogPosts[0].isVideo && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm ring-1 ring-white/30 transition-transform group-hover:scale-110">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand-red shadow-xl">
                      <Play size={26} fill="currentColor" />
                    </div>
                  </div>
                </div>
              )}
            </motion.article>
          )}

          {/* Smaller cards */}
          {blogPosts.slice(1).map((post, index) => {
            const cfg = typeConfig[post.type] ?? typeConfig.Tip
            const TypeIcon = cfg.icon
            return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group flex overflow-hidden rounded-2xl bg-white card-glow transition-all duration-300 hover:-translate-y-1 hover:card-glow-hover cursor-pointer lg:col-span-2"
              >
                {/* Thumbnail */}
                <div className="relative w-36 shrink-0 overflow-hidden sm:w-44">
                  <SmartImage
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    fallbackClassName={`h-full bg-gradient-to-br ${post.accent}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-brand-navy/20" />
                  {post.isVideo && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-brand-red shadow-lg transition-transform group-hover:scale-110">
                        <Play size={16} fill="currentColor" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${cfg.class}`}>
                      <TypeIcon size={10} />
                      {post.type}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-extrabold uppercase leading-snug tracking-wide text-brand-navy">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-brand-muted line-clamp-2">
                      {post.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand-red transition-all hover:text-brand-red-dark group-hover:gap-2.5"
                  >
                    Ver más
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Load more teaser */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 flex justify-center"
        >
          <div className="inline-flex items-center gap-4 rounded-2xl border border-brand-navy/10 bg-white px-8 py-5 card-glow">
            <div className="flex -space-x-2">
              {['bg-brand-red', 'bg-brand-navy', 'bg-amber-400', 'bg-brand-slate'].map((c, i) => (
                <div key={i} className={`h-7 w-7 rounded-full ${c} ring-2 ring-white`} />
              ))}
            </div>
            <p className="text-sm font-semibold text-brand-muted">
              Más contenido próximamente · <span className="text-brand-red">Síguenos en Instagram</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
