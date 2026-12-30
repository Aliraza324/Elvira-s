import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef } from 'react'
import Boat from './Boat.jsx'

const letters = [...'Elvira’s']

const layers = [
  { drop: -6, phase: 1.9, speed: 0.55, fill: '#17777d' },
  { drop: 14, phase: 0, speed: 1, fill: 'rgb(14 98 105 / 0.88)' },
  { drop: 46, phase: 3.4, speed: 0.75, fill: '#0b3d45' },
]

/**
 * The name floats on the water and the ferry follows the pointer.
 * With no pointer over it, the ferry sails its own crossing.
 */
export default function Harbour() {
  const root = useRef(null)
  const boat = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end end'] })
  const rise = useTransform(scrollYProgress, [0.25, 1], still ? ['0%', '0%'] : ['95%', '0%'])

  useEffect(() => {
    const el = root.current
    const glyphs = [...el.querySelectorAll('[data-glyph]')]
    const paths = [...el.querySelectorAll('[data-wave]')]
    let width = 0
    let height = 0
    let level = 0
    let centres = []
    let frame = 0
    let last = 0
    let time = 0
    let x = 0
    let velocity = 0
    let facing = 1
    let pointer = null

    function measure() {
      width = el.clientWidth
      height = el.clientHeight
      level = width * 0.24 + 32
      centres = glyphs.map((glyph) => glyph.offsetLeft + glyph.offsetWidth / 2)
    }

    function surface(at, phase = 0, speed = 1) {
      const size = Math.max(5, width * 0.0075)
      const k = (Math.PI * 2) / Math.max(320, width * 0.36)
      const wake = Math.exp(-(((at - x) / (width * 0.09)) ** 2)) * Math.min(Math.abs(velocity) * 0.035, 16)
      return (
        size * (Math.sin(at * k + time * 1.15 * speed + phase) + 0.45 * Math.sin(at * k * 2.3 - time * 0.8 + phase)) + wake
      )
    }

    function draw() {
      layers.forEach(({ drop, phase, speed }, i) => {
        let d = `M0 ${height}`
        const step = Math.max(10, width / 90)
        for (let at = 0; at <= width + step; at += step) {
          d += `L${at.toFixed(1)} ${(level + drop + surface(at, phase, speed)).toFixed(1)}`
        }
        paths[i].setAttribute('d', `${d}V${height}Z`)
      })
      glyphs.forEach((glyph, i) => {
        const slope = (surface(centres[i] + 30) - surface(centres[i] - 30)) / 60
        glyph.style.transform = `translateY(${surface(centres[i]).toFixed(2)}px) rotate(${(slope * 26).toFixed(2)}deg)`
      })
      const slope = Math.atan((surface(x + 40) - surface(x - 40)) / 80) * 57.3
      boat.current.style.transform = `translate(${x.toFixed(1)}px, ${(level + 16 + surface(x)).toFixed(1)}px) translate(-50%, -100%) rotate(${slope.toFixed(2)}deg) scaleX(${facing.toFixed(3)})`
    }

    function tick(now) {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      time += dt
      const target = pointer ?? width * (0.5 + 0.4 * Math.sin(time * 0.16 - 0.9))
      const top = Math.max(width * 0.55, 260)
      const wanted = Math.max(-top, Math.min(top, (target - x) * 1.6))
      velocity += (wanted - velocity) * Math.min(1, dt * 2.6)
      x += velocity * dt
      if (Math.abs(velocity) > 12) facing += (Math.sign(velocity) - facing) * Math.min(1, dt * 7)
      draw()
      frame = requestAnimationFrame(tick)
    }

    const resize = new ResizeObserver(() => {
      measure()
      draw()
    })
    measure()
    x = width * 0.2
    resize.observe(el)
    if (still) return () => resize.disconnect()

    // Only animate while the harbour is on screen
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (!entry.isIntersecting) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    })
    visible.observe(el)
    const follow = (event) => {
      pointer = event.clientX - el.getBoundingClientRect().left
    }
    const release = () => {
      pointer = null
    }
    el.addEventListener('pointermove', follow)
    el.addEventListener('pointerdown', follow)
    el.addEventListener('pointerleave', release)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      visible.disconnect()
      el.removeEventListener('pointermove', follow)
      el.removeEventListener('pointerdown', follow)
      el.removeEventListener('pointerleave', release)
    }
  }, [still])

  const wave = (i) => (
    <svg className="absolute inset-0 size-full">
      <path data-wave fill={layers[i].fill} />
    </svg>
  )

  return (
    <div ref={root} aria-hidden="true" className="relative h-[calc(32vw+6rem)] touch-pan-y select-none overflow-hidden bg-linear-to-b from-ink to-[#2b8a8c] to-85%">
      {/* A sunrise, or a fried egg */}
      <motion.div
        style={{ y: rise }}
        className="absolute left-[56%] top-[calc(6vw+2rem)] size-[25vw] rounded-full bg-yolk shadow-[0_0_9vw_2vw_rgb(255_184_56/0.45)]"
      />
      {wave(0)}
      <div className="absolute inset-x-0 top-[calc(7.8vw+2rem)] flex justify-center font-display text-[25.5vw] font-bold leading-none tracking-[-0.05em]">
        {letters.map((letter, i) => (
          <span
            key={i}
            data-glyph
            className="block bg-linear-to-b from-white from-25% to-aqua to-80% bg-clip-text px-[0.03em] text-transparent will-change-transform"
          >
            {letter}
          </span>
        ))}
      </div>
      {wave(1)}
      <div ref={boat} className="absolute left-0 top-0 w-[clamp(6.5rem,16vw,16rem)] origin-bottom will-change-transform">
        <Boat />
      </div>
      {wave(2)}
    </div>
  )
}
