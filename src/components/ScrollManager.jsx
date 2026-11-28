import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { lenis } from '../lib/lenis'

export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => lenis.scrollTo(hash, { offset: -80 }), 100)
      return () => clearTimeout(t)
    }
    lenis.scrollTo(0, { immediate: true })
  }, [pathname, hash, key])

  return null
}