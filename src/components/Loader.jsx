import { motion } from 'framer-motion'
import { logo } from '../data/siteData'

export default function Loader() {
  return (
    <motion.div
      exit={{ y: '-100%' }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-100 grid place-items-center bg-ink"
    >
      <div className="relative grid place-items-center">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute h-32 w-32 rounded-full border-2 border-ripple-500"
            initial={{ scale: 0.6, opacity: 0.8 }}
            animate={{ scale: 3, opacity: 0 }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.5, ease: 'easeOut' }}
          />
        ))}

        {logo ? (
          <motion.img
            src={logo}
            alt="Ripples"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="relative h-28 w-28 rounded-full bg-white object-cover"
          />
        ) : (
          <span className="relative text-4xl font-extrabold text-butter-100">
            Ripples<span className="text-ripple-500">.</span>
          </span>
        )}
      </div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="absolute bottom-16 text-sm font-semibold uppercase tracking-widest text-butter-100/70"
      >
        Healthy Deliciousness
      </motion.p>
    </motion.div>
  )
}