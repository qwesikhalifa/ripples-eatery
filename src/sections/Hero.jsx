import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import jollof from '../assets/jollof.jpg'
import chicken from '../assets/chicken.jpg'
import welchs from '../assets/Welchs.png'
import assortedFriedrice from '../assets/Assorted Fried rice.png'
import { Link } from 'react-router-dom'
import { logo, platforms } from '../data/siteData'
const MotionLink = motion.create(Link)

// Floating food elements. Replace the emoji with real photos later.
const floaters = [
  { src: jollof, alt: 'Jollof rice with chicken', shape: 'circle', className: 'left-[4%] top-[26%] w-32 md:w-48', delay: 0 },
  { src: welchs, alt: 'Welch fruit drink', shape: 'bottle', className: 'right-[8%] top-[22%] w-16 md:w-24', delay: 0.6 },
  { src: chicken, alt: 'Grilled chicken', shape: 'circle', className: 'left-[10%] bottom-[20%] w-28 md:w-40', delay: 1.2 },
  { src: assortedFriedrice, alt: 'Assorted fried rice', shape: 'cutout', className: 'right-[10%] bottom-[22%] w-28 md:w-44', delay: 1.8 },
]

// How each photo is styled
const shapeStyles = {
  circle: 'aspect-square w-full rounded-full object-cover shadow-2xl ring-4 ring-white',
  bottle: 'w-full mix-blend-multiply',
  cutout: 'w-full drop-shadow-2xl',
}

const marqueeItems = [
  'Healthy Deliciousness',
  'Fresh Meals',
  'Cold Drinks',
  'Bulk Orders',
  'Walk-ins Welcome',
]

// Animation settings: parent staggers its children
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.4 } },
}
const rise = {
  hidden: { y: '110%' },
  show: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}
const fade = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
}

export default function Hero() {
  // Parallax: blobs drift as you scroll down
  const { scrollY } = useScroll()
  const blobY = useTransform(scrollY, [0, 600], [0, 150])
  const blobY2 = useTransform(scrollY, [0, 600], [0, -100])

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-butter-100 pt-32"
    >
      {/* Background blobs */}
      <motion.div
        style={{ y: blobY }}
        className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-ripple-400/40 blur-3xl"
      />
      <motion.div
        style={{ y: blobY2 }}
        className="absolute -right-24 bottom-32 h-96 w-96 rounded-full bg-butter-300/70 blur-3xl"
      />

    {/* Floating food */}
    {floaters.map((f) => (
  <motion.div
    key={f.alt}
    className={`absolute hidden select-none sm:block ${f.className}`}
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1, y: [0, -22, 0], rotate: [-4, 4, -4] }}
    transition={{
      opacity: { delay: 1 + f.delay * 0.3 },
      scale: { delay: 1 + f.delay * 0.3, type: 'spring' },
      y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: f.delay },
      rotate: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: f.delay },
    }}
  >
    <img src={f.src} alt={f.alt} className={shapeStyles[f.shape]} />
  </motion.div>
    ))}

      {/* Main content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 text-center"      >
        {logo && (
  <motion.img
    variants={fade}
    src={logo}
    alt="Ripples logo"
    className="mb-5 h-24 w-24 rounded-full bg-white object-cover shadow-xl ring-4 ring-white"
  />
)}
        <motion.p
          variants={fade}
          className="mb-6 rounded-full border-2 border-ink px-4 py-1 text-sm font-semibold"
        >
          Meals & Drinks · Accra
        </motion.p>

<h1 className="text-[2.5rem] font-extrabold leading-none sm:text-6xl md:text-7xl lg:text-8xl">          <span className="block overflow-hidden pb-2">
            <motion.span variants={rise} className="block">
              Healthy
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span variants={rise} className="block text-ripple-500">
              Deliciousness
            </motion.span>
          </span>
        </h1>

        <motion.p variants={fade} className="mt-6 max-w-xl text-lg text-ink/80">
          Fresh, wholesome meals and refreshing drinks made to make you feel as
          good as they taste. Order online, walk in, or book us for your event.
        </motion.p>

        <motion.div variants={fade} className="mt-8 flex flex-wrap justify-center gap-4">
          <MotionLink
  to="/order"
  whileHover={{ scale: 1.06 }}
  whileTap={{ scale: 0.95 }}
  className="group flex items-center gap-2 rounded-full bg-ink px-8 py-4 font-bold text-butter-100"
>
  Order Now
  <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
</MotionLink>
         <MotionLink
  to="/menu"
  whileHover={{ scale: 1.06 }}
  whileTap={{ scale: 0.95 }}
  className="rounded-full border-2 border-ink px-8 py-4 font-bold hover:bg-ripple-500"
>
  See Menu
</MotionLink>
        </motion.div>

       <motion.div variants={fade} className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
  <span className="font-medium text-ink/70">Order on:</span>
  {platforms.map((p) => (
    <motion.a
      key={p.name}
      href={p.url}
      target="_blank"
      rel="noreferrer"
      whileHover={{ scale: 1.1, y: -3 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 font-semibold shadow-md"
    >
      {p.logo && <img src={p.logo} alt="" className="h-5 w-5 rounded object-contain" />}
      {p.name}
    </motion.a>
  ))}
</motion.div>
      </motion.div>

      {/* Scrolling strip */}
      <div className="relative z-10 mt-16 overflow-hidden bg-ink py-4 text-butter-100">
        <motion.div
          className="flex w-max gap-10 whitespace-nowrap text-xl font-bold"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 25, ease: 'linear', repeat: Infinity }}
        >
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-10">
              {item}
              <span className="text-ripple-500">✦</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}