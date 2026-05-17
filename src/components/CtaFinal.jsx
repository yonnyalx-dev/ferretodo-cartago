import { motion } from 'framer-motion'
import { MessageCircle, Phone, ArrowRight } from 'lucide-react'
import Button from './ui/Button'
import { whatsappUrl, site } from '../config/site'

export default function CtaFinal() {
  return (
    <section id="contacto" className="scroll-mt-20 py-20 sm:py-28">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl bg-brand-navy"
        >
          {/* Background image with overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: "url('/images/hero.jpg')" }}
          />

          {/* Multi-layer gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-navy-deep via-brand-navy to-brand-slate/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-deep/90 via-transparent to-brand-red/20" />
          <div className="noise-texture absolute inset-0 opacity-40" />
          <div className="diagonal-lines absolute inset-0 opacity-80" />
          <div className="grid-pattern absolute inset-0 opacity-60" />

          {/* Ambient glows */}
          <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 -translate-y-1/3 translate-x-1/4 rounded-full bg-brand-red/20 blur-[80px]" />
          <div className="pointer-events-none absolute left-1/3 bottom-0 h-64 w-64 translate-y-1/3 rounded-full bg-brand-red/15 blur-[80px]" />

          {/* Content */}
          <div className="relative z-10 px-8 py-20 text-center sm:px-16 sm:py-24">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-5 py-2 text-xs font-bold uppercase tracking-widest text-white/80 backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-red" />
              Atención rápida por WhatsApp
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-display text-4xl font-extrabold uppercase leading-[0.9] tracking-wide text-white sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              ¿Necesitas materiales{' '}
              <br className="hidden sm:block" />
              o{' '}
              <span className="text-gradient-red">herramientas?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
              className="mx-auto mt-6 max-w-xl text-lg text-white/70 leading-relaxed"
            >
              Escríbenos y te asesoramos con lo que necesitas.{' '}
              <strong className="text-white/90">Respuesta inmediata</strong>, stock disponible y precios justos.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45 }}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Button
                href={whatsappUrl('Hola, necesito cotizar materiales o herramientas.')}
                variant="whatsapp"
                size="xl"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={24} />
                Contactar por WhatsApp
              </Button>
              <Button
                href={`tel:${site.phone.replace(/\s/g, '')}`}
                variant="secondary"
                size="xl"
              >
                <Phone size={22} />
                Llamar ahora
              </Button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold uppercase tracking-wider text-white/40"
            >
              {['✓ Sin costo de asesoría', '✓ Respuesta en minutos', '✓ Stock disponible'].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </motion.div>
          </div>

          {/* Bottom red stripe */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-red to-transparent" />
        </motion.div>
      </div>
    </section>
  )
}
