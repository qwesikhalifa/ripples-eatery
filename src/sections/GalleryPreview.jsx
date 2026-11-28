import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SeeMore from '../components/SeeMore'
import { galleryImages } from '../data/siteData'

export default function GalleryPreview() {
  const preview = galleryImages.slice(0, 6)

  return (
    <section className="bg-butter-200 px-6 py-24">
      <div className="mx-auto max-w-6xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-semibold uppercase tracking-widest text-ripple-600">
            Gallery
          </p>
          <h2 className="mt-2 text-5xl font-extrabold md:text-6xl">
            A Taste Of Ripples
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {preview.map((g, i) => (
            <motion.div
              key={g.src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group overflow-hidden rounded-2xl"
            >
              <Link to="/gallery">
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <SeeMore to="/gallery">View Gallery</SeeMore>
        </div>
      </div>
    </section>
  )
}