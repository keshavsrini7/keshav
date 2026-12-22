import { useEffect, useRef } from 'react'

import { cx } from '../lib/cx'

type Node = { x: number; y: number; vx: number; vy: number; r: number }

// Canvas network of drifting nodes. Used behind the loading screen and the
// hero. Pauses on reduced motion and only draws a single static frame.
export function NeuralField({
  className,
  density = 1,
  interactive = false,
  color = '56, 189, 248',
}: {
  className?: string
  density?: number
  interactive?: boolean
  color?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let nodes: Node[] = []
    let raf = 0
    const pointer = { x: -9999, y: -9999 }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.max(18, Math.min(90, Math.round(((width * height) / 22_000) * density)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.24,
        r: Math.random() * 1.3 + 0.8,
      }))
      if (reduce) draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const linkDist = Math.min(170, Math.max(110, width / 9))

      if (!reduce) {
        for (const n of nodes) {
          n.x += n.vx
          n.y += n.vy
          if (n.x < -24) n.x = width + 24
          else if (n.x > width + 24) n.x = -24
          if (n.y < -24) n.y = height + 24
          else if (n.y > height + 24) n.y = -24
          if (interactive) {
            const dx = n.x - pointer.x
            const dy = n.y - pointer.y
            const d = Math.hypot(dx, dy)
            if (d < 170 && d > 0.1) {
              n.x += (dx / d) * 0.6
              n.y += (dy / d) * 0.6
            }
          }
        }
      }

      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d = Math.hypot(dx, dy)
          if (d < linkDist) {
            ctx.strokeStyle = `rgba(${color}, ${((1 - d / linkDist) * 0.24).toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = `rgba(${color}, 0.8)`
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }

      if (interactive && pointer.x > -9000) {
        const glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 180)
        glow.addColorStop(0, `rgba(${color}, 0.10)`)
        glow.addColorStop(1, `rgba(${color}, 0)`)
        ctx.fillStyle = glow
        ctx.fillRect(pointer.x - 180, pointer.y - 180, 360, 360)
      }

      if (!reduce) raf = requestAnimationFrame(draw)
    }

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
    }
    const onLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }

    resize()
    if (!reduce) raf = requestAnimationFrame(draw)

    const observer = new ResizeObserver(() => {
      resize()
    })
    observer.observe(canvas)
    if (interactive) {
      window.addEventListener('pointermove', onPointer, { passive: true })
      window.addEventListener('pointerleave', onLeave)
    }

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [density, interactive, color])

  return <canvas ref={canvasRef} aria-hidden className={cx('pointer-events-none absolute inset-0 size-full', className)} />
}
