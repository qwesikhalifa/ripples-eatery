import { motion } from 'framer-motion'
import { Clock, MapPin, Navigation, Phone, Share2 } from 'lucide-react'
import SocialLinks from '../components/SocialLinks'
import OpenNow from '../components/OpenNow'
import { brand, hours } from '../data/siteData'

const place = encodeURIComponent(`${brand.address}, Accra, Ghana`)

export default function Visit() {
  return (
    <section id="visit" className="bg-ink px-6 py-24 text-butter-100">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="font-semibold uppercase tracking-widest text-ripple-500">
            Visit Us
          </p>
          <h2 className="mt-2 text-5xl font-extrabold md:text-6xl">Come Hungry</h2>
          <div className="mt-4">
            <OpenNow />
          </div>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="space-y-6 rounded-3xl bg-ink-soft p-8"
          >
            <div className="flex gap-4">
              <MapPin className="mt-1 shrink-0 text-ripple-500" />
              <div>
                <h3 className="font-bold">Find us</h3>
                <p className="text-butter-100/70">{brand.address}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${place}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-ripple-500 px-4 py-2 text-sm font-bold text-ink hover:bg-butter-300"
                >
                  <Navigation size={16} />
                  Get directions
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="mt-1 shrink-0 text-ripple-500" />
              <div className="w-full">
                <h3 className="font-bold">Opening hours</h3>
                <ul className="mt-2 divide-y divide-butter-100/10">
                  {hours.rows.map((r) => (
                    <li key={r.day} className="flex justify-between py-2 text-butter-100/80">
                      <span>{r.day}</span>
                      <span className="font-semibold text-butter-300">{r.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone className="mt-1 shrink-0 text-ripple-500" />
              <div>
                <h3 className="font-bold">Call us</h3>
                <div className="mt-2 flex flex-wrap gap-3">
                  {brand.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p}`}
                      className="rounded-full border-2 border-butter-100/30 px-4 py-2 text-sm font-semibold hover:border-ripple-500 hover:text-ripple-500"
                    >
                      {p}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-4">
  <Share2 className="mt-1 shrink-0 text-ripple-500" />
  <div>
    <h3 className="font-bold">Follow us</h3>
    <div className="mt-2">
      <SocialLinks />
    </div>
  </div>
</div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="min-h-90 overflow-hidden rounded-3xl border-4 border-ripple-500"
          >
            <iframe
              title="Ripples location"
              src={`https://www.google.com/maps?q=${place}&output=embed`}
              className="h-full min-h-90 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}