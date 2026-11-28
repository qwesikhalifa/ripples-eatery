import { motion } from 'framer-motion'
import SeeMore from '../components/SeeMore'
import { img } from '../data/images'

export default function AboutPreview() {
  return (
    <section className="overflow-hidden bg-butter-200 px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <motion.img
          src={img('Jollof rice.jpg')}
          alt="Ripples jollof rice"
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto h-72 w-72 rounded-full object-cover shadow-2xl ring-8 ring-white md:h-96 md:w-96"
        />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-semibold uppercase tracking-widest text-ripple-600">
            About Us
          </p>
          <h2 className="mt-2 text-5xl font-extrabold leading-tight">
            Healthy Deliciousness, <span className="text-ripple-500">served fresh</span>
          </h2>
          <p className="mt-4 text-lg text-ink/80">
            Freshly made local and continental meals, plus refreshing drinks,
            for delivery, walk-ins and events.
          </p>
          <div className="mt-8">
            <SeeMore to="/about">Our story</SeeMore>
          </div>
        </motion.div>
      </div>
    </section>
  )
}