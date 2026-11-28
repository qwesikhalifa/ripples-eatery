import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Play } from 'lucide-react'
import { FaTiktok } from 'react-icons/fa6'

export default function VideoCard({ video }) {
  const cardRef = useRef(null)
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  // phones have no hover, so there we preview when the card is on screen
  const isTouch =
    typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches
  const inView = useInView(cardRef, { amount: 0.7 })

  const play = () => {
    const v = videoRef.current
    if (!v) return
    v.play().then(() => setPlaying(true)).catch(() => {})
  }

  const stop = () => {
    const v = videoRef.current
    if (!v) return
    v.pause()
    v.currentTime = 0.1
    setPlaying(false)
  }

  useEffect(() => {
    if (!isTouch) return
    const v = videoRef.current
    if (!v) return
    if (inView) {
      v.play().then(() => setPlaying(true)).catch(() => {})
    } else {
      v.pause()
      v.currentTime = 0.1
      setPlaying(false)
    }
  }, [inView, isTouch])

  return (
    <motion.a
      ref={cardRef}
      href={video.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`${video.title}, watch on TikTok`}
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.5 }}
      className="group relative block aspect-9/16 overflow-hidden rounded-2xl bg-ink shadow-lg"
    >
      {/* #t=0.1 makes the browser show a first-frame thumbnail */}
      <video
        ref={videoRef}
        src={`${video.src}#t=0.1`}
        muted
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-cover"
      />

      {/* TikTok badge */}
      <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-ink/70 text-butter-100">
        <FaTiktok size={14} />
      </span>

      {/* Play icon, hidden while previewing */}
      <span
        className={`absolute inset-0 grid place-items-center transition-opacity duration-300 ${
          playing ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span className="grid h-14 w-14 place-items-center rounded-full bg-ripple-500 text-ink shadow-xl transition-transform group-hover:scale-110">
          <Play size={24} fill="currentColor" />
        </span>
      </span>

      {/* Title bar */}
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent p-4 pt-10 text-butter-100">
        <p className="font-bold">{video.title}</p>
        <p className="text-xs text-butter-100/70 opacity-0 transition-opacity group-hover:opacity-100">
          Click to watch on TikTok
        </p>
      </div>
    </motion.a>
  )
}