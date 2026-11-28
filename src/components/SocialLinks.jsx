import { motion } from 'framer-motion'
import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa6'
import { socials } from '../data/siteData'

const icons = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  TikTok: FaTiktok,
}

export default function SocialLinks() {
  return (
    <ul className="flex gap-3">
      {socials.map((s) => {
        const Icon = icons[s.name]
        return (
          <li key={s.name}>
            <motion.a
              href={s.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Ripples on ${s.name}`}
              whileHover={{ y: -4, scale: 1.15, rotate: -6 }}
              whileTap={{ scale: 0.9 }}
              className="grid h-11 w-11 place-items-center rounded-full bg-ripple-500 text-ink transition-colors hover:bg-butter-300"
            >
              <Icon size={20} />
            </motion.a>
          </li>
        )
      })}
    </ul>
  )
}