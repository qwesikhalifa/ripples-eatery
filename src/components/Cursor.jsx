import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  // only on devices with a real mouse
  const [enabled] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches
  )
  const [hovering, setHovering] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40 })
  const sy = useSpring(y, { stiffness: 500, damping: 40 })

  useEffect(() => {
    if (!enabled) return
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const over = (e) =>
      setHovering(!!e.target.closest('a, button, input, textarea, select'))

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-100 -ml-4 -mt-4 hidden md:block"
    >
      <motion.div
        animate={{ scale: hovering ? 2 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={`h-8 w-8 rounded-full border-2 border-ripple-500 transition-colors ${
          hovering ? 'bg-ripple-500/30' : ''
        }`}
      />
    </motion.div>
  )
}