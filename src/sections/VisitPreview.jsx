import { motion } from 'framer-motion'
import { Clock, MapPin, Phone } from 'lucide-react'
import OpenNow from '../components/OpenNow'
import SeeMore from '../components/SeeMore'
import { brand, hours } from '../data/siteData'

export default function VisitPreview() {
  const items = [
    { icon: MapPin, title: 'Find us', text: brand.address },
    { icon: Clock, title: 'Hours', text: `${hours.rows[0].day}, ${hours.rows[0].time}` },
    { icon: Phone, title: 'Call us', text: brand.phones.join(' / ') },
  ]

  return (
    <section className="bg-ink px-6 py-24 text-butter-100">
      <div className="mx-auto max-w-6xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-semibold uppercase tracking-widest text-ripple-500">
            Visit Us
          </p>
          <h2 className="mt-2 text-5xl font-extrabold md:text-6xl">Come Hungry</h2>
          <div className="mt-4">
            <OpenNow />
          </div>
        </motion.div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="rounded-3xl bg-ink-soft p-6"
            >
              <it.icon className="mx-auto text-ripple-500" size={30} />
              <h3 className="mt-3 font-bold">{it.title}</h3>
              <p className="mt-1 text-butter-100/70">{it.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <SeeMore to="/visit" dark>See directions & map</SeeMore>
        </div>
      </div>
    </section>
  )
}