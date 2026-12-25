import { useEffect, useRef, useState } from 'react'

const W = 1312
const H = 1199
const BLUR_HEIGHT = 420

const EYES = [
  {
    L: [502, 376],
    R: [590.5, 378],
    t: [517, 346, 566, 338],
    b: [522, 387, 563, 388],
    c: [546, 367],
    skin: '#e99b79',
    pink: 'M590.5 378Q584 371 582 377Q584 382 590.5 378Z',
  },
  {
    L: [672, 376],
    R: [766, 368],
    t: [689, 346, 737, 334],
    b: [693, 384, 737, 387],
    c: [719, 365],
    skin: '#f3a885',
    pink: 'M672 376Q678 368 683 379Q676 381 672 376Z',
  },
] as const

type EyeSpec = (typeof EYES)[number]

const curve = (e: EyeSpec, h: readonly number[]) => `M${e.L}C${h[0]} ${h[1]} ${h[2]} ${h[3]} ${e.R}`
const back = (e: EyeSpec, h: readonly number[]) => `C${h[2]} ${h[3]} ${h[0]} ${h[1]} ${e.L}`
const clamp = (x: number) => Math.max(0, Math.min(1, x))
const smooth = (x: number) => {
  const c = clamp(x)
  return c * c * (3 - 2 * c)
}

export default function CharacterCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const blurRef = useRef<HTMLCanvasElement>(null)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    const view = canvasRef.current
    if (!view) return
    const out = view.getContext('2d')
    const blur = blurRef.current?.getContext('2d')
    if (!out) {
      setUnavailable(true)
      return
    }

    const make = () => {
      const c = document.createElement('canvas')
      c.width = W
      c.height = H
      return c
    }

    const base = make()
    const baseCtx = base.getContext('2d')
    const face = make()
    const f = face.getContext('2d')
    if (!baseCtx || !f) {
      setUnavailable(true)
      return
    }

    const disc = (x: number, y: number, r: number, fill: string | CanvasGradient) => {
      f.fillStyle = fill
      f.beginPath()
      f.arc(x, y, r, 0, Math.PI * 2)
      f.fill()
    }

    const line = (d: string, w: number, color: string) => {
      f.lineWidth = w
      f.strokeStyle = color
      f.lineCap = 'round'
      f.stroke(new Path2D(d))
    }

    const drawEye = (e: EyeSpec, x: number, y: number, v: number) => {
      const open = new Path2D(`${curve(e, e.t)}${back(e, e.b)}Z`)
      const ix = e.c[0] + x
      const iy = e.c[1] + y
      f.save()
      f.clip(open)
      f.fillStyle = '#f7f1ef'
      f.fill(open)
      for (const w of [22, 14, 8]) line(curve(e, e.t), w, 'rgba(120,75,75,.11)')
      const g = f.createRadialGradient(ix, iy + 7, 2, ix, iy, 21.5)
      g.addColorStop(0, '#5a3424')
      g.addColorStop(0.65, '#2b1610')
      g.addColorStop(1, '#0c0504')
      disc(ix, iy, 21.5, g)
      disc(ix, iy, 10, '#090403')
      disc(ix - 10, iy - 6, 4.8, '#fff')
      disc(ix + 8, iy + 8, 2.2, 'rgba(255,255,255,.5)')
      f.fillStyle = '#d98b87'
      f.fill(new Path2D(e.pink))
      f.restore()
      line(curve(e, [e.t[0], e.t[1] - 1, e.t[2], e.t[3] - 1]), 5.5, '#140806')
      line(`M${e.R}${back(e, e.b)}`, 2.5, '#2a120c')
      if (v < 0.02) return
      const h = e.t.map((n, i) => n + (e.b[i] - n) * v)
      const t = e.t
      f.fillStyle = e.skin
      f.fill(new Path2D(`M${e.L[0] - 3} ${e.L[1]}C${t[0]} ${t[1] - 9} ${t[2]} ${t[3] - 9} ${e.R[0] + 3} ${e.R[1]}L${e.R}${back(e, h)}Z`))
      line(curve(e, h), 5, '#140806')
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let aim = { x: 0.95, y: 0 }
    const eyes = { x: 0.95, y: 0 }
    const head = { x: 0, y: 0 }
    let moved = -1e9
    let nextLook = 4000
    let nextTwitch = 0
    let jx = 0
    let jy = 0
    let prev = 0
    let start = 0
    let raf = 0
    let cancelled = false

    const follow = (ev: PointerEvent) => {
      const r = view.getBoundingClientRect()
      if (!r.width || !r.height) return
      const z = Math.min(r.width / W, r.height / H)
      const dx = (ev.clientX - r.left - (r.width - W * z) / 2) / z - 632
      const dy = (ev.clientY - r.top - (r.height - H * z) / 2) / z - 366
      const d = Math.hypot(dx, dy) || 1
      const k = Math.min(1, d / 300)
      aim = { x: (dx / d) * k, y: (dy / d) * k }
      moved = performance.now()
    }

    const renderBlur = () => {
      if (!blur) return
      blur.clearRect(0, 0, W, BLUR_HEIGHT)
      blur.drawImage(view, 0, H - BLUR_HEIGHT, W, BLUR_HEIGHT, 0, 0, W, BLUR_HEIGHT)
    }

    const renderStatic = () => {
      f.drawImage(base, 0, 0)
      EYES.forEach((e) => drawEye(e, 0, 0, 0))
      out.clearRect(0, 0, W, H)
      out.drawImage(face, 0, 0)
      renderBlur()
    }

    const frame = (now: number) => {
      if (cancelled) return
      start = start || now
      const dt = Math.min(50, now - (prev || now))
      prev = now
      const T = now - start

      if (now - moved > 3000 && T > nextLook) {
        aim = Math.random() < 0.35 ? { x: 0, y: 0 } : { x: Math.random() * 1.8 - 0.9, y: Math.random() * 0.9 - 0.45 }
        nextLook = T + 1200 + Math.random() * 2200
      }
      if (T > nextTwitch) {
        jx = Math.random() * 1.4 - 0.7
        jy = Math.random() - 0.5
        nextTwitch = T + 300 + Math.random() * 700
      }

      const ke = 1 - Math.exp(-dt / 55)
      const kh = 1 - Math.exp(-dt / 420)
      eyes.x += (aim.x - eyes.x) * ke
      eyes.y += (aim.y - eyes.y) * ke
      head.x += (aim.x - head.x) * kh
      head.y += (aim.y - head.y) * kh

      const u = (T % 5000) - 4700
      const v = u < 0 ? 0 : u < 80 ? smooth(u / 80) : u < 120 ? 1 : 1 - smooth((u - 120) / 170)

      f.clearRect(0, 0, W, H)
      f.drawImage(base, 0, 0)
      EYES.forEach((e) => drawEye(e, eyes.x * 22 + jx, eyes.y * 7 + jy, v))

      const breath = (1 - Math.cos((T / 4200) * 2 * Math.PI)) / 2
      const sway = Math.sin(T / 2900)
      const w = (y: number) => 1 - smooth((y - 600) / 320)
      const dx = (y: number) => w(y) * (head.x * 7 + sway * 2 + (head.x * 0.009 + sway * 0.003) * (700 - y))
      const dy = (y: number) => -breath * 6 * clamp((H - y) / 350) + w(y) * head.y * 6

      out.clearRect(0, 0, W, H)
      for (let y = 0; y < H; y += 4) {
        const h = Math.min(4, H - y)
        const s = 1 + breath * 0.012 * smooth((y - 650) / 220)
        const top = y + dy(y)
        out.drawImage(face, 0, y, W, h, (W * (1 - s)) / 2 + dx(y), top, W * s, y + h + dy(y + h) - top + 0.7)
      }
      renderBlur()
      raf = window.requestAnimationFrame(frame)
    }

    const art = new Image()
    art.onload = () => {
      if (cancelled) return
      baseCtx.drawImage(art, 0, 0, W, H)
      if (reduceMotion) {
        renderStatic()
      } else {
        window.addEventListener('pointermove', follow, { passive: true })
        window.addEventListener('pointerdown', follow, { passive: true })
        raf = window.requestAnimationFrame(frame)
      }
    }
    art.onerror = () => {
      if (!cancelled) setUnavailable(true)
    }
    art.src = '/assets/character-portrait-cutout.webp'

    return () => {
      cancelled = true
      window.cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', follow)
      window.removeEventListener('pointerdown', follow)
    }
  }, [])

  return (
    <div className="relative aspect-[1312/1199] w-full">
      {unavailable ? (
        <p className="absolute inset-0 grid place-items-center text-sm">Portrait unavailable</p>
      ) : (
        <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_72%,#000d_82%,#0006_92%,transparent)]">
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            className="block h-auto w-full [mask-image:linear-gradient(to_bottom,#000_70%,#000c_82%,transparent_98%)]"
            role="img"
            aria-label="Portrait of Rishabh"
          />
          <canvas
            ref={blurRef}
            width={W}
            height={BLUR_HEIGHT}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 block h-auto w-full blur-[6px] [mask-image:linear-gradient(to_bottom,transparent_14%,#0007_48%,#000_88%)]"
          />
        </div>
      )}
    </div>
  )
}
