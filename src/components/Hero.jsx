import { motion } from 'framer-motion'
import { MessageCircle, ArrowRight, ChevronDown, ShieldCheck, Star, Package } from 'lucide-react'
import Button from './ui/Button'
import Logo from './ui/Logo'
import { whatsappUrl } from '../config/site'



const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 28 },
  animate:    { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-brand-navy-deep">
      {/* Hero background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage: "url('/images/portada.png')",
          transformOrigin: 'center center',
        }}
      />

      {/* Layered overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-deep/98 via-brand-navy/85 to-brand-navy/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-deep/80 via-transparent to-transparent" />
      <div className="noise-texture absolute inset-0 opacity-50" />
      <div className="diagonal-lines absolute inset-0 opacity-60" />

      {/* Ambient glow blobs */}
      <div className="pointer-events-none absolute right-0 top-0 h-[600px] w-[600px] translate-x-1/3 -translate-y-1/4 rounded-full bg-brand-red/12 blur-[120px]" />
      <div className="pointer-events-none absolute -left-20 bottom-1/4 h-96 w-96 rounded-full bg-brand-slate/30 blur-[100px]" />

      {/* Main content */}
      <div className="section-container relative z-10 flex flex-1 flex-col justify-center py-16 sm:py-20">
        <div className="max-w-4xl">

          {/* Badge */}
          <motion.div {...fadeUp(0.1)}>
            <span className="badge-pill-light mb-6 inline-flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-red opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-red" />
              </span>
              Ferretería local · Cartago, Valle del Cauca
            </span>
          </motion.div>

          {/* Logo */}
          <motion.div {...fadeUp(0.2)} className="mb-8">
            <Logo light size="lg" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            {...fadeUp(0.3)}
            className="font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-wide text-white sm:text-6xl md:text-7xl lg:text-[88px]"
          >
            Todo para{' '}
            <br className="hidden sm:block" />
            tu proyecto{' '}
            <span className="relative inline-block text-gradient-red">
              en un solo lugar
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            {...fadeUp(0.45)}
            className="mt-7 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl"
          >
            Herramientas, materiales y soluciones para{' '}
            <strong className="font-semibold text-white/95">construcción, hogar e industria.</strong>{' '}
            Stock siempre disponible y asesoría especializada.
          </motion.p>

          {/* CTAs */}
          <motion.div
            {...fadeUp(0.55)}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Button
              href={whatsappUrl()}
              variant="whatsapp"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={22} />
              Escríbenos por WhatsApp
            </Button>
            <Button href="#categorias" variant="secondary" size="lg">
              Ver productos
              <ArrowRight size={20} />
            </Button>
          </motion.div>
        </div>
      </div>



      {/* Scroll indicator */}
      <motion.a
        href="#categorias"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute right-8 bottom-12 hidden flex-col items-center gap-2 text-white/40 transition-colors hover:text-white/80 lg:flex"
        aria-label="Explorar"
      >
        <span className="[writing-mode:vertical-lr] text-xs font-bold uppercase tracking-[0.2em]">Explorar</span>
        <ChevronDown className="animate-bounce mt-1" size={20} />
      </motion.a>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-16 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
