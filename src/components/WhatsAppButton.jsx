import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { brand } from '../data/siteData'

export default function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent('Hi Ripples, I would like to ask about your menu.')}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: 'spring' }}
      whileHover={{ scale: 1.15 }}
      className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-ripple-500 text-ink shadow-xl"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-ripple-500 opacity-40" />
      <MessageCircle className="relative" size={26} />
    </motion.a>
  )
}