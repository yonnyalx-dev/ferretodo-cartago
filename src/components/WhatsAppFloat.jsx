import { useState } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { whatsappUrl, site } from '../config/site'

export default function WhatsAppFloat() {
  const [tooltip, setTooltip] = useState(false)

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3 sm:right-7 sm:bottom-7">
      {/* Tooltip bubble */}
      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            transition={{ duration: 0.22 }}
            className="relative mr-1 w-64 rounded-2xl bg-white p-4 shadow-2xl shadow-brand-navy/20 ring-1 ring-brand-navy/8"
          >
            {/* Close */}
            <button
              onClick={() => setTooltip(false)}
              className="absolute right-3 top-3 text-brand-muted transition-colors hover:text-brand-navy"
              aria-label="Cerrar"
            >
              <X size={14} />
            </button>
            {/* Agent avatar */}
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white text-sm font-bold shadow">
                FT
              </div>
              <div>
                <p className="text-sm font-bold text-brand-navy">Ferretodo Cartago</p>
                <p className="flex items-center gap-1 text-[11px] text-green-500 font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                  En línea ahora
                </p>
              </div>
            </div>
            <p className="text-[13px] leading-relaxed text-brand-muted">
              ¡Hola! 👋 ¿En qué podemos ayudarte hoy?<br/>
              Escríbenos y te respondemos de inmediato.
            </p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-2.5 text-sm font-bold text-white transition-all hover:bg-[#1ebe57]"
            >
              <MessageCircle size={16} />
              Iniciar chat
            </a>
            {/* Arrow pointer */}
            <div className="absolute -bottom-2 right-6 h-4 w-4 rotate-45 bg-white shadow-sm ring-1 ring-brand-navy/8" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Float button */}
      <motion.button
        onClick={() => setTooltip(!tooltip)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        className="relative flex h-15 w-15 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/40"
        aria-label="Contactar por WhatsApp"
      >
        {/* Pulse ring */}
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25" />
        <MessageCircle size={28} />
        {/* Notification dot */}
        <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-red text-[9px] font-bold text-white ring-2 ring-white">
          1
        </span>
      </motion.button>
    </div>
  )
}
