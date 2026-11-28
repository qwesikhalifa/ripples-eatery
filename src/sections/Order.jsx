import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin, Phone, Send, Store, Users } from 'lucide-react'
import { brand, platforms } from '../data/siteData'

const reveal = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.7 },
}

const inputClass =
  'w-full rounded-xl border-2 border-ink/20 bg-white px-4 py-3 text-ink outline-none transition focus:border-ink'

export default function Order() {
  const [form, setForm] = useState({
    name: '',
    type: '',
    guests: '',
    date: '',
    details: '',
  })

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const message =
      `Hello Ripples, I'd like a bulk/event order.\n\n` +
      `Name: ${form.name}\n` +
      `Event type: ${form.type}\n` +
      `Number of people: ${form.guests}\n` +
      `Date needed: ${form.date}\n` +
      `Details: ${form.details}`
    window.open(
      `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`,
      '_blank'
    )
  }

  return (
    <section id="order" className="bg-butter-100 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div {...reveal} className="text-center">
          <p className="font-semibold uppercase tracking-widest text-ripple-600">
            Get Your Food
          </p>
          <h2 className="mt-2 text-5xl font-extrabold md:text-6xl">
            Three Ways To Order
          </h2>
        </motion.div>

        {/* 1. Delivery platforms */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {platforms.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -10, rotate: -1 }}
              className="group relative flex flex-col items-center rounded-3xl bg-white p-8 text-center shadow-lg"
            >
              <div className="grid h-24 w-24 place-items-center rounded-2xl bg-butter-100 transition-transform duration-300 group-hover:scale-110">
                {p.logo && (
                  <img src={p.logo} alt={`${p.name} logo`} className="h-16 w-16 object-contain" />
                )}
              </div>
              <h3 className="mt-5 text-2xl font-extrabold">{p.name}</h3>
              <p className="mt-1 text-ink/60">{p.blurb}</p>
              <span className="mt-5 flex items-center gap-1 rounded-full bg-ink px-5 py-2 text-sm font-bold text-butter-100 transition group-hover:bg-ripple-500 group-hover:text-ink">
                Order on {p.name}
                <ArrowUpRight size={16} />
              </span>
            </motion.a>
          ))}
        </div>

        {/* 2 & 3. Walk-in + Bulk */}
        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          <motion.div {...reveal} className="rounded-3xl bg-ink p-8 text-butter-100 lg:col-span-2">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-ripple-500 text-ink">
              <Store size={28} />
            </div>
            <h3 className="mt-5 text-3xl font-extrabold">Walk In</h3>
            <p className="mt-2 text-butter-100/70">
              Prefer to eat with us or pick up? Come through, we'd love to see you.
            </p>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 shrink-0 text-ripple-500" size={20} />
                {brand.address}
              </li>
              {brand.phones.map((ph) => (
                <li key={ph} className="flex items-center gap-3">
                  <Phone className="shrink-0 text-ripple-500" size={20} />
                  <a href={`tel:${ph}`} className="hover:text-ripple-500">
                    {ph}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...reveal} className="rounded-3xl bg-ripple-500 p-8 lg:col-span-3">
            <div className="flex items-center gap-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink text-ripple-500">
                <Users size={28} />
              </div>
              <div>
                <h3 className="text-3xl font-extrabold">Bulk & Event Orders</h3>
                <p className="text-ink/80">
                  Offices, parties, weddings, meetings. Tell us what you need.
                </p>
              </div>
            </div>

            <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
              <input required name="name" value={form.name} onChange={update} placeholder="Your name / company" className={inputClass} />
              <input required name="type" value={form.type} onChange={update} placeholder="Event type (e.g. Birthday)" className={inputClass} />
              <input required name="guests" value={form.guests} onChange={update} type="number" min="1" placeholder="Number of people" className={inputClass} />
              <input required name="date" value={form.date} onChange={update} type="date" className={inputClass} />
              <textarea
                name="details"
                value={form.details}
                onChange={update}
                rows="3"
                placeholder="What would you like? Any special requests?"
                className={`${inputClass} sm:col-span-2`}
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 font-bold text-butter-100 sm:col-span-2"
              >
                <Send size={18} />
                Send Request on WhatsApp
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}