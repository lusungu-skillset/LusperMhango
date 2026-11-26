'use client'

import { useEffect, useRef } from 'react'

const LINE_COUNT = 10
const SEGMENTS = 64
const FRAME_INTERVAL_MS = 1000 / 30

const seeded = (n: number) => {
  const value = Math.sin(n * 127.1) * 43758.5453
  return value - Math.floor(value)
}

const LINES = Array.from({ length: LINE_COUNT }, (_, index) => ({
  start: 0.08 + seeded(index + 1) * 0.84,
  end: 0.08 + seeded(index + 11) * 0.84,
  waves: 1 + Math.round(seeded(index + 21) * 3) * 0.5,
  amplitude: 0.02 + seeded(index + 31) * 0.035,
  speed: (0.12 + seeded(index + 41) * 0.16) * (index % 2 ? 1 : -1),
  phase: seeded(index + 51) * Math.PI * 2,
}))

export function FlowLines() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let scale = 1
    let frame = 0
    let lastDraw = -Infinity
    let onScreen = true

    const pointAt = (line: (typeof LINES)[number], t: number, time: number) => ({
      x: width * (-0.05 + t * 1.1),
      y:
        (line.start + (line.end - line.start) * t) * height +
        Math.sin(t * line.waves * Math.PI * 2 - time * line.speed + line.phase) *
          line.amplitude *
          height,
    })

    const draw = (time: number) => {
      context.setTransform(scale, 0, 0, scale, 0, 0)
      context.clearRect(0, 0, width, height)
      context.lineWidth = 1
      context.strokeStyle = 'rgb(32 33 31 / 0.13)'
      context.fillStyle = '#20211f'

      LINES.forEach((line, index) => {
        context.beginPath()
        for (let segment = 0; segment <= SEGMENTS; segment++) {
          const point = pointAt(line, segment / SEGMENTS, time)
          if (segment === 0) context.moveTo(point.x, point.y)
          else context.lineTo(point.x, point.y)
        }
        context.stroke()

        if (index % 3 === 0) {
          const travel = (((time * 0.02 * Math.sign(line.speed) + index * 0.37) % 1) + 1) % 1
          const dot = pointAt(line, travel, time)
          context.beginPath()
          context.arc(dot.x, dot.y, 2, 0, Math.PI * 2)
          context.fill()
        }
      })
    }

    const tick = (now: number) => {
      frame = 0
      if (!onScreen || document.hidden || reducedMotion.matches) return
      if (now - lastDraw >= FRAME_INTERVAL_MS) {
        draw(now / 1000)
        lastDraw = now
      }
      frame = requestAnimationFrame(tick)
    }

    const restart = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      if (reducedMotion.matches) draw(0)
      else if (onScreen && !document.hidden) frame = requestAnimationFrame(tick)
    }

    const resizeObserver = new ResizeObserver(() => {
      const bounds = canvas.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      scale = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      draw(reducedMotion.matches ? 0 : performance.now() / 1000)
      restart()
    })

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      restart()
    })

    resizeObserver.observe(canvas)
    intersectionObserver.observe(canvas)
    document.addEventListener('visibilitychange', restart)
    reducedMotion.addEventListener('change', restart)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', restart)
      reducedMotion.removeEventListener('change', restart)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full"
    />
  )
}
