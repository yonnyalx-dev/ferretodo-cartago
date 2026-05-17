import { MapPin, Phone, Clock, Facebook, Instagram, Music2, ArrowUpRight } from 'lucide-react'
import Logo from './ui/Logo'
import { site, whatsappUrl } from '../config/site'

const navLinks = [
  { href: '#categorias', label: 'Categorías' },
  { href: '#nosotros',   label: 'Por qué elegirnos' },
  { href: '#recursos',   label: 'Tips & Reels' },
  { href: '#galeria',    label: 'Galería' },
  { href: '#contacto',   label: 'Contacto' },
]

const socials = [
  { icon: Facebook,  label: 'Facebook',  href: site.social.facebook },
  { icon: Instagram, label: 'Instagram', href: site.social.instagram },
  { icon: Music2,    label: 'TikTok',    href: site.social.tiktok },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brand-navy-deep text-white">
      {/* Main footer body */}
      <div className="section-container py-20">
        <div className="grid gap-12 lg:grid-cols-4">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Logo light size="lg" />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/55">
              Tu ferretería de confianza en Cartago. Herramientas, materiales y asesoría
              personalizada para cada proyecto, grande o pequeño.
            </p>

            {/* Social icons */}
            <div className="mt-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-white/40">
                Síguenos
              </p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-all duration-300 hover:border-brand-red/60 hover:bg-brand-red hover:-translate-y-0.5"
                  >
                    <Icon size={18} className="text-white/60 transition-colors group-hover:text-white" />
                  </a>
                ))}
              </div>
            </div>

            {/* WhatsApp pill */}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 px-5 py-3 text-sm font-semibold text-[#25D366] transition-all hover:bg-[#25D366]/20 hover:-translate-y-0.5"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#25D366]" />
              </span>
              Escríbenos ahora · WhatsApp
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Links column */}
          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-widest text-white/40">
              Navegación
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-[15px] text-white/65 transition-colors hover:text-white"
                  >
                    <span className="h-px w-4 origin-left scale-x-0 rounded-full bg-brand-red transition-transform group-hover:scale-x-100" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-widest text-white/40">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-red/15 text-brand-red">
                  <MapPin size={14} />
                </div>
                <span className="text-[15px] leading-relaxed text-white/65">{site.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-red/15 text-brand-red">
                  <Phone size={14} />
                </div>
                <a
                  href={`tel:${site.phone.replace(/\s/g, '')}`}
                  className="text-[15px] text-white/65 transition-colors hover:text-white"
                >
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-red/15 text-brand-red">
                  <Clock size={14} />
                </div>
                <span className="text-[15px] leading-relaxed text-white/65">{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="section-divider" />

      {/* Bottom bar */}
      <div className="section-container flex flex-col items-center justify-between gap-3 py-7 sm:flex-row">
        <p className="text-sm text-white/35">
          © {year} {site.name}. Todos los derechos reservados.
        </p>
        <p className="text-xs text-white/25">
          Diseño con ❤️ para Cartago, Valle del Cauca
        </p>
      </div>
    </footer>
  )
}
