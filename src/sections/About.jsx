import { motion } from 'framer-motion'
import Counter from '../components/Counter'
import { img } from '../data/images'
import { menuItems, platforms } from '../data/siteData'

const stats = [
  { to: menuItems.length, suffix: '+', label: 'Dishes & drinks' },
  { to: platforms.length, suffix: '', label: 'Delivery apps' },
  { to: 14, suffix: ' hrs', label: 'Open every weekday' },
]

const perks = ['Fresh meals', 'Local & continental', 'Delivery, walk-in & bulk']

export default function About() {
  return (
    <section id="about" className="overflow-hidden bg-butter-200 px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        {/* Photo collage */}
        <div className="relative mx-auto h-105 w-full max-w-md">
          <motion.img
            src={img('Jollof rice.jpg')}
            alt="Ripples jollof rice"
            initial={{ opacity: 0, x: -60, rotate: -10 }}
            whileInView={{ opacity: 1, x: 0, rotate: -6 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="absolute left-0 top-0 h-64 w-56 rounded-3xl object-cover shadow-2xl ring-4 ring-white"
          />
          <motion.img
            src={img('Waakye.jpg')}
            alt="Ripples waakye"
            initial={{ opacity: 0, x: 60, rotate: 10 }}
            whileInView={{ opacity: 1, x: 0, rotate: 6 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="absolute bottom-0 right-0 h-64 w-56 rounded-3xl object-cover shadow-2xl ring-4 ring-white"
          />
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, type: 'spring' }}
            className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ripple-500 text-center text-xs font-extrabold leading-tight text-ink shadow-xl"
          >
            Healthy
            <br />
            Delicious
          </motion.div>
        </div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-semibold uppercase tracking-widest text-ripple-600">
            About Us
          </p>
          <h2 className="mt-2 text-5xl font-extrabold leading-tight md:text-6xl">
            Food that tastes good <span className="text-ripple-500">and feels good</span>
          </h2>
          <p className="mt-5 text-lg text-ink/80">
            Ripples Eatery serves freshly made meals and refreshing drinks, from
            your favourite local Ghanaian dishes to continental plates. Our
            promise is simple: Healthy Deliciousness in every bite.
          </p>
          <p className="mt-4 text-lg text-ink/80">
            Order on Bolt Food, Hubtel or Chowdeck, walk in and eat with us, or
            let us cater your office lunch, party or event.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {perks.map((p) => (
              <span
                key={p}
                className="rounded-full border-2 border-ink px-4 py-1.5 text-sm font-semibold"
              >
                {p}
              </span>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 rounded-3xl bg-ink p-6 text-center text-butter-100">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-extrabold text-ripple-500 md:text-4xl">
                  <Counter to={s.to} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-xs md:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}