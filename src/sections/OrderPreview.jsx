import { motion } from 'framer-motion'
import SeeMore from '../components/SeeMore'
import { platforms } from '../data/siteData'

export default function OrderPreview() {
  return (
    <section className="bg-butter-100 px-6 py-24">
      <div className="mx-auto max-w-6xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-semibold uppercase tracking-widest text-ripple-600">
            Get Your Food
          </p>
          <h2 className="mt-2 text-5xl font-extrabold md:text-6xl">
            Hungry? Order Your Way
          </h2>
        </motion.div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {platforms.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -8, scale: 1.05 }}
              className="flex items-center gap-3 rounded-full bg-white px-6 py-3 text-lg font-bold shadow-lg"
            >
              <img src={p.logo} alt="" className="h-10 w-10 rounded-lg object-contain" />
              {p.name}
            </motion.a>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm font-semibold">
          <span className="rounded-full border-2 border-ink px-4 py-1.5">🚶 Walk-ins welcome</span>
          <span className="rounded-full border-2 border-ink px-4 py-1.5">🎉 Bulk & event orders</span>
        </div>

        <div className="mt-10">
          <SeeMore to="/order">See all ways to order</SeeMore>
        </div>
      </div>
    </section>
  )
}