import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { brand, logo, navLinks } from '../data/siteData'


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // highlight "Menu" while we're on the menu page
const isActive = (to) => pathname === to
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full bg-ink px-5 text-butter-100 shadow-xl ring-1 ring-butter-100/10 transition-all duration-300 ${
          scrolled ? 'py-2' : 'py-3'
        }`}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          {logo && (
            <img
              src={logo}
              alt="Ripples logo"
              className="h-10 w-10 rounded-full bg-white object-cover"
            />
          )}
          <span className="text-2xl font-extrabold">
            {brand.name}
            <span className="text-ripple-500">.</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className="group relative py-1 text-sm font-medium">
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 w-full origin-left bg-ripple-500 transition-transform duration-300 group-hover:scale-x-100 ${
                    isActive(link.to) ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* Order button */}
        <motion.div
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:block"
        >
          <Link
            to="/order"
            className="block rounded-full bg-ripple-500 px-5 py-2 text-sm font-bold text-ink"
          >
            Order Now
          </Link>
        </motion.div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl bg-ink p-6 text-butter-100 md:hidden"
          >
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className="block text-lg font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/order"
                  onClick={() => setOpen(false)}
                  className="block rounded-full bg-ripple-500 px-5 py-3 text-center font-bold text-ink"
                >
                  Order Now
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}