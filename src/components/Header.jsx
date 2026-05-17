import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from './ui/Logo'
import Button from './ui/Button'
import { whatsappUrl, site } from '../config/site'

const links = [
  { href: '#categorias',  label: 'Categorías' },
  { href: '#nosotros',    label: 'Nosotros' },
  { href: '#recursos',    label: 'Tips & Reels' },
  { href: '#galeria',     label: 'Galería' },
  { href: '#contacto',    label: 'Contacto' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      {/* Top announcement bar */}
      <div className="relative z-50 hidden bg-brand-red py-1.5 text-center text-xs font-semibold uppercase tracking-widest text-white sm:block">
        <span className="mr-3 opacity-70">📞</span>
        Llámanos: {site.phone} &nbsp;·&nbsp; Lun–Sáb 7 am – 6 pm
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-brand-navy/97 py-3 shadow-2xl shadow-brand-navy/50 backdrop-blur-lg'
            : 'bg-brand-navy py-4'
        }`}
      >
        <div className="section-container flex items-center justify-between">
          {/* Logo */}
          <a href="#" aria-label="Inicio" className="shrink-0">
            <Logo light />
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white/80 transition-colors hover:text-white"
              >
                {link.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-brand-red transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${site.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-white"
            >
              <Phone size={15} />
              {site.phone}
            </a>
            <Button
              href={whatsappUrl()}
              variant="primary"
              size="sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </Button>
          </div>

          {/* Hamburger */}
          <button
            type="button"
            className="rounded-lg p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden border-t border-white/10 bg-brand-navy-deep lg:hidden"
            >
              <nav className="section-container flex flex-col gap-1 py-6">
                {links.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-4 py-3 text-lg font-semibold text-white/85 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
                    {link.label}
                  </motion.a>
                ))}
                <div className="mt-4 border-t border-white/10 pt-4">
                  <Button
                    href={whatsappUrl()}
                    variant="whatsapp"
                    size="md"
                    className="w-full"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Escríbenos por WhatsApp
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
