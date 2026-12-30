import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useEffect, useRef } from 'react'
import { photo } from '../lib/photos.js'

const wrap = (degrees) => ((((degrees + 180) % 360) + 360) % 360) - 180

function Dish({ dish, index, step, angle, onPick }) {
  // Dishes grow as they come round to the front.
  const scale = useTransform(angle, (a) => {
    const away = Math.min(Math.abs(wrap(a + index * step)) / step, 1)
    return 1 - 0.42 * away
  })
  return (
    <div
      className="absolute -left-[calc(var(--dish)/2)] -top-[calc(var(--dish)/2)] size-(--dish)"
      style={{
        transform: `rotate(calc(var(--front) + ${index * step}deg)) translateX(var(--reach)) rotate(calc(var(--front) * -1))`,
      }}
    >
      <motion.img
        {...photo(dish.id)}
        sizes="(min-width: 1024px) 40vw, 76vw"
        alt=""
        draggable={false}
        onTap={() => onPick(index)}
        style={{ scale }}
        className="size-full object-contain drop-shadow-[0_22px_22px_rgb(5_39_45/0.3)]"
      />
    </div>
  )
}

/**
 * A big round table that runs off the edge of the page. Spin it by dragging,
 * or let the buttons turn it. The dish at the front is the active one.
 */
export default function Turntable({ dishes, active, onChange }) {
  const root = useRef(null)
  const tabletop = useRef(null)
  const dragged = useRef(false)
  const still = useReducedMotion()
  const seen = useInView(root, { once: true, amount: 0.6 })
  const step = 360 / dishes.length
  const angle = useMotionValue(still ? 0 : 200)

  useEffect(() => {
    if (!seen) return
    // Always take the short way round
    const target = angle.get() + wrap(-active * step - angle.get())
    if (still) {
      angle.set(target)
      return
    }
    const turn = animate(angle, target, { type: 'spring', stiffness: 55, damping: 13, mass: 1.1 })
    return () => turn.stop()
  }, [active, angle, seen, step, still])

  /** Dragging along the table's edge turns it by the same distance. */
  function turnBy({ x, y }) {
    const sideways = getComputedStyle(root.current).getPropertyValue('--front').trim() !== '0deg'
    const reach = tabletop.current.offsetWidth / 2
    return ((sideways ? -x : y) / reach) * (180 / Math.PI)
  }

  function settle(_, info) {
    const landing = angle.get() + turnBy(info.velocity) * 0.18
    const next = ((Math.round(-landing / step) % dishes.length) + dishes.length) % dishes.length
    if (next !== active) onChange(next)
    else {
      const target = angle.get() + wrap(-active * step - angle.get())
      animate(angle, target, { type: 'spring', stiffness: 90, damping: 15 })
    }
    // Swallow the tap that ends a drag
    setTimeout(() => {
      dragged.current = false
    }, 0)
  }

  return (
    <motion.div
      ref={root}
      aria-hidden="true"
      onPanStart={() => {
        dragged.current = true
        angle.stop()
      }}
      onPan={(_, info) => angle.set(angle.get() + turnBy(info.delta))}
      onPanEnd={settle}
      className="absolute inset-0 cursor-grab touch-pan-y select-none lg:[mask-image:linear-gradient(to_bottom,transparent,black_13%)] [--dish:min(78vw,46svh)] [--front:90deg] [--reach:min(80vw,48svh)] active:cursor-grabbing lg:[--dish:min(41vw,74svh)] lg:[--front:0deg] lg:[--reach:min(41vw,76svh)]"
    >
      {/* The tabletop fades out at the top, where the hero blends in */}
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_45%)]">
        <div className="absolute left-1/2 top-[calc(50%-var(--reach))] lg:left-[calc(50%-var(--reach))] lg:top-1/2">
          <div
            ref={tabletop}
            className="absolute -left-(--reach) -top-(--reach) size-[calc(var(--reach)*2)] rounded-full bg-white/35"
          />
          <div className="absolute -left-[calc(var(--reach)*0.62)] -top-[calc(var(--reach)*0.62)] size-[calc(var(--reach)*1.24)] rounded-full border-2 border-white/50" />
        </div>
      </div>

      <div
        className="absolute left-1/2 top-[calc(50%-var(--reach))] lg:left-[calc(50%-var(--reach))] lg:top-1/2"
      >
        <motion.div
          style={{ rotate: angle }}
          initial={{ opacity: 0 }}
          animate={{ opacity: seen ? 1 : 0 }}
          transition={{ duration: 0.35 }}
          className="absolute left-0 top-0 size-0"
        >
          {dishes.map((dish, i) => (
            <Dish
              key={dish.id}
              dish={dish}
              index={i}
              step={step}
              angle={angle}
              onPick={(index) => !dragged.current && onChange(index)}
            />
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}
