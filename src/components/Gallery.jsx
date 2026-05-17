import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import SmartImage from './ui/SmartImage'
import { galleryImages } from '../data/content'

export default function Gallery() {
  return (
    <section id="galeria" className="scroll-mt-20 bg-white py-24 sm:py-32">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12">
          <SectionHeading
            eyebrow="Galería"
            title="Nuestro local y productos"
            subtitle="Conoce el espacio donde encontrarás todo para hacer realidad tu proyecto."
            className="mb-0"
          />
          <div className="mt-4 shrink-0 sm:mt-0">
            <div className="inline-flex items-center gap-2 rounded-lg border border-brand-navy/10 bg-brand-light px-4 py-2 text-sm font-semibold text-brand-muted">
              <Camera size={16} className="text-brand-red" />
              Cartago, Valle del Cauca
            </div>
          </div>
        </div>

        {/* Masonry grid */}
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {galleryImages.map((img, index) => (
            <motion.div
              key={img.src + index}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 break-inside-avoid"
            >
              <div className="group relative overflow-hidden rounded-2xl cursor-pointer">
                <SmartImage
                  src={img.src}
                  alt={img.alt}
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-108 ${
                    img.tall ? 'min-h-[340px]' : 'min-h-[220px]'
                  }`}
                  fallbackClassName={`w-full bg-gradient-to-br from-brand-slate to-brand-navy ${
                    img.tall ? 'min-h-[340px]' : 'min-h-[220px]'
                  }`}
                />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-deep/85 via-brand-navy/20 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

                {/* Caption */}
                <div className="absolute inset-x-0 bottom-0 translate-y-2 px-5 pb-5 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="font-display text-lg font-bold uppercase tracking-wide text-white">
                    {img.alt}
                  </p>
                </div>

                {/* Corner badge */}
                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-brand-red/90 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:scale-110">
                  <Camera size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 rounded-2xl bg-brand-light px-8 py-8 text-center"
        >
          <p className="text-brand-muted">
            ¿Quieres ver más? Visítanos o síguenos en{' '}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-brand-red transition-colors hover:text-brand-red-dark"
            >
              @ferretodocartago
            </a>{' '}
            en Instagram.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
