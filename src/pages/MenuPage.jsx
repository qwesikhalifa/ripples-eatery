import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search } from 'lucide-react'
import MenuCard from '../components/MenuCard'
import { menuCategories, menuItems } from '../data/siteData'

export default function MenuPage() {
  const [active, setActive] = useState('All')
  const [query, setQuery] = useState('')

  const items = menuItems.filter(
    (i) =>
      (active === 'All' || i.category === active) &&
      i.name.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <main>
      {/* Header with rippling rings */}
      <section className="relative overflow-hidden bg-butter-100 px-6 pb-16 pt-36 text-center">
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute h-64 w-64 rounded-full border-2 border-ripple-500"
              initial={{ scale: 0.4, opacity: 0.7 }}
              animate={{ scale: 3.5, opacity: 0 }}
              transition={{ duration: 6, repeat: Infinity, delay: i * 2, ease: 'easeOut' }}
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-semibold uppercase tracking-widest text-ripple-600"
          >
            À La Carte
          </motion.p>
          <h1 className="mt-2 overflow-hidden pb-2 text-6xl font-extrabold md:text-7xl">
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Our Full <span className="text-ripple-500">Menu</span>
            </motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-3 text-lg text-ink/70"
          >
            Prices vary, so tap Order on any dish to ask for today's price.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-5 flex flex-wrap justify-center gap-3 text-sm font-semibold"
          >
            <span className="rounded-full bg-ink px-4 py-2 text-butter-300">
              Local dishes from GH₵35
            </span>
            <span className="rounded-full bg-ink px-4 py-2 text-butter-300">
              Continental from GH₵40
            </span>
          </motion.div>
        </div>
      </section>

      {/* Filters + grid */}
      <section className="bg-ink px-6 pb-24 text-butter-100">
        {/* Sticky search and tabs */}
        <div className="sticky top-24 z-40 -mx-6 bg-ink/90 px-6 py-5 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-4">
            <label className="relative w-full max-w-md">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-butter-100/50"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for a dish..."
                className="w-full rounded-full border-2 border-ink-soft bg-ink-soft py-3 pl-11 pr-4 text-butter-100 outline-none transition focus:border-ripple-500"
              />
            </label>

            <div className="flex flex-wrap justify-center gap-2">
              {menuCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className="relative rounded-full px-5 py-2 text-sm font-semibold"
                >
                  {active === cat && (
                    <motion.span
                      layoutId="menu-page-pill"
                      className="absolute inset-0 rounded-full bg-ripple-500"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      active === cat ? 'text-ink' : 'text-butter-100'
                    }`}
                  >
                    {cat}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl">
          <p className="mt-6 text-sm text-butter-100/50">
            Showing {items.length} {items.length === 1 ? 'dish' : 'dishes'}
          </p>

          <motion.div layout className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {items.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </AnimatePresence>
          </motion.div>

          {items.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-5xl">🍽️</p>
              <p className="mt-4 text-xl font-bold">No dish found</p>
              <button
                onClick={() => {
                  setQuery('')
                  setActive('All')
                }}
                className="mt-4 rounded-full bg-ripple-500 px-6 py-2 font-bold text-ink"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Bulk order nudge */}
          <div className="mt-16 flex flex-col items-center justify-between gap-4 rounded-3xl bg-ripple-500 p-8 text-center text-ink md:flex-row md:text-left">
            <div>
              <h3 className="text-2xl font-extrabold">Ordering for an office or event?</h3>
              <p className="text-ink/80">We do bulk orders. Tell us what you need.</p>
            </div>
            <Link
              to="/order"
              className="rounded-full bg-ink px-6 py-3 font-bold text-butter-100 transition hover:scale-105"
            >
              Request a bulk order
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}