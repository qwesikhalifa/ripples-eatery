import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import ScrollManager from './components/ScrollManager'
import ScrollProgress from './components/ScrollProgress'
import Cursor from './components/Cursor'
import Loader from './components/Loader'
import Home from './pages/Home'
import MenuPage from './pages/MenuPage'
import AboutPage from './pages/AboutPage'
import OrderPage from './pages/OrderPage'
import GalleryPage from './pages/GalleryPage'
import VisitPage from './pages/VisitPage'

export default function App() {
  const [loading, setLoading] = useState(true)
  const { pathname } = useLocation()

  // hide the loader after 1.8 seconds
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

      <ScrollProgress />
      <Cursor />
      <ScrollManager />

      {/* The site mounts once the loader starts leaving, so the hero animates in on reveal */}
      {!loading && (
        <>
          <Navbar />

          {/* key={pathname} replays this fade on every page change */}
          <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/order" element={<OrderPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/visit" element={<VisitPage />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </motion.div>

          <Footer />
          <WhatsAppButton />
        </>
      )}
    </>
  )
}