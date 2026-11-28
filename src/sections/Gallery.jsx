import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { FaTiktok } from 'react-icons/fa6'
import VideoCard from '../components/VideoCard'
import { galleryImages, tiktokUrl, videos } from '../data/siteData'

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  // close the enlarged photo with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setSelected(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section id="gallery" className="bg-butter-200 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="font-semibold uppercase tracking-widest text-ripple-600">
            Gallery
          </p>
          <h2 className="mt-2 text-5xl font-extrabold md:text-6xl">
            A Taste Of Ripples
          </h2>
        </motion.div>

        {videos.length > 0 && (
  <div className="mt-12">
    <h3 className="text-center text-3xl font-extrabold">Watch Us In Action</h3>
    <p className="mt-2 text-center text-ink/70">
      Hover to preview. Click to watch the full video on TikTok.
    </p>

    <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
      {videos.map((v) => (
        <VideoCard key={v.id} video={v} />
      ))}
    </div>

    <div className="mt-8 text-center">
      <a
        href={tiktokUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-bold text-butter-100 transition hover:bg-ripple-500 hover:text-ink"
      >
        <FaTiktok />
        Follow us on TikTok
      </a>
    </div>

    <h3 className="mt-16 text-center text-3xl font-extrabold">Photos</h3>
  </div>
)}

        <div className="mt-12 columns-2 gap-4 md:columns-3">
          {galleryImages.map((g, i) => (
            <motion.button
              key={g.src}
              onClick={() => setSelected(g)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group mb-4 block w-full overflow-hidden rounded-2xl"
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="w-full transition-transform duration-500 group-hover:scale-110"
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Enlarged photo */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-60 grid place-items-center bg-ink/90 p-6"
          >
            <button className="absolute right-6 top-6 text-butter-100" aria-label="Close">
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selected.src}
              alt={selected.alt}
              className="max-h-[85vh] max-w-full rounded-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}