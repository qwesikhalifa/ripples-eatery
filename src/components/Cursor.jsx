import { useEffect, useRef } from 'react'

const LIFETIME = 200 // how long (ms) each part of the trail stays visible
const MAX_WIDTH = 1 // thickness of the trail at the mouse

export default function Cursor() {
  const canvasRef = useRef(null)

  useEffect(() => {
    // only on devices with a real mouse, and only if motion is welcome
    const hasMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!hasMouse || reduceMotion) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let points = []
    let raf = 0
    let running = false

    // make the canvas fill the screen and stay sharp on high-resolution screens
    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const draw = (now) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      // forget points that have faded out
      points = points.filter((p) => now - p.t < LIFETIME)

      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      // older segments are thinner and more transparent
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1]
        const b = points[i]
        const life = 1 - (now - b.t) / LIFETIME // 1 = brand new, 0 = gone

        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)

        // soft orange glow
        ctx.strokeStyle = `rgba(249, 115, 22, ${life})`
        ctx.lineWidth = MAX_WIDTH * life
        ctx.shadowColor = '#f97316'
        ctx.shadowBlur = 16 * life
        ctx.stroke()

        // bright yellow core
        ctx.strokeStyle = `rgba(255, 235, 153, ${life * 0.9})`
        ctx.lineWidth = MAX_WIDTH * life * 0.35
        ctx.shadowBlur = 0
        ctx.stroke()
      }

      // keep animating only while part of the trail is still visible
      if (points.length) {
        raf = requestAnimationFrame(draw)
      } else {
        running = false
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      }
    }

    const onMove = (e) => {
      points.push({ x: e.clientX, y: e.clientY, t: performance.now() })
      if (points.length > 200) points.shift()

      if (!running) {
        running = true
        raf = requestAnimationFrame(draw)
      }
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-100"
    />
  )
}