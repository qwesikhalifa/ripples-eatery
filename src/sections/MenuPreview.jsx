import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import MenuCard from '../components/MenuCard'
import { featuredMenuIds, menuItems } from '../data/siteData'

// lets a router Link be animated like any motion element
const MotionLink = motion.create(Link)

export default function MenuPreview() {
  const featured = featuredMenuIds
    .map((id) => menuItems.find((item) => item.id === id))
    .filter(Boolean)

  return (
    <section id="menu-preview" className="bg-ink px-6 py-24 text-butter-100">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="font-semibold uppercase tracking-widest text-ripple-500">
            Customer Favourites
          </p>
          <h2 className="mt-2 text-5xl font-extrabold md:text-6xl">
            A Taste Of Our Menu
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-butter-100/70">
            A few of the dishes people keep coming back for. There's plenty
            more on the full menu.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <MotionLink
            to="/menu"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex items-center gap-2 rounded-full bg-ripple-500 px-8 py-4 text-lg font-bold text-ink"
          >
            View Full Menu
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </MotionLink>
        </div>
      </div>
    </section>
  )
}