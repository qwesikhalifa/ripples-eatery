import { ArrowRight } from 'lucide-react'
import MotionLink from './MotionLink'

export default function SeeMore({ to, children, dark = false }) {
  return (
    <MotionLink
      to={to}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className={`group inline-flex items-center gap-2 rounded-full px-8 py-4 font-bold ${
        dark ? 'bg-ripple-500 text-ink' : 'bg-ink text-butter-100'
      }`}
    >
      {children}
      <ArrowRight
        size={20}
        className="transition-transform group-hover:translate-x-1"
      />
    </MotionLink>
  )
}