import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { brand } from '../data/siteData'

const orderLink = (name) =>
  `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    `Hi Ripples, I would like to order: ${name}. What is the price?`
  )}`

export default function MenuCard({ item }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35 }}
      className="group flex flex-col overflow-hidden rounded-3xl border-2 border-ink-soft bg-ink-soft transition-colors hover:border-ripple-500"
    >
      {/* Photo, or emoji if the photo is missing */}
      <div className="grid h-48 place-items-center overflow-hidden bg-butter-100">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className={`h-full w-full transition-transform duration-500 group-hover:scale-110 ${
              item.category === 'Drinks'
                ? 'object-contain p-3 mix-blend-multiply'
                : 'object-cover'
            }`}
          />
        ) : (
          <span className="text-7xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-125">
            {item.emoji}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 text-butter-100">
        <p className="text-xs font-semibold uppercase tracking-wider text-ripple-500">
          {item.category}
        </p>
        <h3 className="mt-1 text-xl font-bold leading-snug">{item.name}</h3>
        {item.desc && (
          <p className="mt-1 text-sm text-butter-100/60">{item.desc}</p>
        )}

        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="font-bold text-butter-300">
            {item.price ? `GH₵ ${item.price}` : 'Ask for price'}
          </span>
          <a
            href={orderLink(item.name)}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full bg-ripple-500 px-4 py-2 text-sm font-bold text-ink transition hover:bg-butter-300"
          >
            <MessageCircle size={16} />
            Order
          </a>
        </div>
      </div>
    </motion.article>
  )
}