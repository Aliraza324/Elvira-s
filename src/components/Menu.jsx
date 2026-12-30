import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { useState } from 'react'
import { board, cafe, dishes } from '../content.js'
import Turntable from './Turntable.jsx'

const settle = [0.16, 1, 0.3, 1]

// Eased stops, so the hero melts into the menu with no visible band
const melt =
  'linear-gradient(to bottom, transparent, rgb(0 0 0 / 0.04) 15%, rgb(0 0 0 / 0.16) 32%, rgb(0 0 0 / 0.42) 52%, rgb(0 0 0 / 0.74) 72%, rgb(0 0 0 / 0.94) 88%, black)'

function Arrow({ label, flip, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-12 cursor-pointer lg:size-14 place-items-center rounded-full bg-ink text-white transition hover:bg-teal active:scale-95"
    >
      <svg
        viewBox="0 0 24 24"
        className={`size-6 ${flip ? 'rotate-180' : ''}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 12h16M13 5l7 7-7 7" />
      </svg>
    </button>
  )
}

function Board() {
  return (
    <div className="bg-foam px-3 py-3 sm:px-5 sm:py-5">
      <div className="mx-auto max-w-[92rem] rounded-[2rem] bg-ink px-6 py-14 text-white sm:px-10 lg:rounded-[3rem] lg:px-16 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="title max-w-[10ch]">Also up on the board</h2>
          <p className="max-w-[40ch] text-lg text-white/85">
            Specials change with the kitchen. For today’s, or to ask about vegan and gluten free, ring{' '}
            <a
              href={cafe.phoneHref}
              className="whitespace-nowrap font-semibold text-aqua underline decoration-aqua/50 underline-offset-4 hover:decoration-aqua"
            >
              {cafe.phone}
            </a>
            .
          </p>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-3 lg:mt-20 lg:gap-14">
          {Object.entries(board).map(([group, items]) => (
            <div key={group}>
              <h3 className="border-b border-white/20 pb-4 text-xl tracking-tight text-aqua">{group}</h3>
              <ul className="mt-5 space-y-2 font-display text-[clamp(1.35rem,1.75vw,1.75rem)] font-medium leading-tight tracking-[-0.02em]">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Menu() {
  const [active, setActive] = useState(0)
  const dish = dishes[active]
  const { scrollY } = useScroll()
  // Flat at rest, so the first view of the hero stays untouched, then it grows up from the seam
  const blend = useTransform(scrollY, (y) => Math.min(y / (window.innerHeight * 0.3), 1))
  const move = (by) => setActive((active + by + dishes.length) % dishes.length)

  return (
    <section
      id="menu"
      className="relative z-10 scroll-mt-0"
    >
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ backgroundColor: dish.ground }}
        transition={{ duration: 0.7 }}
        style={{ scaleY: blend, maskImage: melt, WebkitMaskImage: melt }}
        className="pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-[48svh] origin-bottom"
      />
      <motion.div
        initial={false}
        animate={{ backgroundColor: dish.ground }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden lg:min-h-svh"
      >
        <div className="relative mt-16 h-[min(92vw,50svh)] lg:absolute lg:mt-0 lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[60%]">
          <Turntable dishes={dishes} active={active} onChange={setActive} />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-foam to-transparent"
        />

        <div className="shell pointer-events-none relative grid lg:min-h-svh lg:grid-cols-[58%_minmax(0,1fr)] lg:items-center lg:py-28">
          <div className="pointer-events-auto pb-14 pt-2 lg:col-start-2 lg:pb-0 lg:pt-0">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl tracking-tight lg:text-2xl">Give the table a spin</h2>
              <div className="flex gap-2">
                <Arrow label="Previous dish" flip onClick={() => move(-1)} />
                <Arrow label="Next dish" onClick={() => move(1)} />
              </div>
            </div>
            <div aria-live="polite" className="mt-4 min-h-[13.5rem] sm:min-h-[12rem] lg:mt-6 lg:min-h-[clamp(18rem,25vw,27rem)]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={dish.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.5, ease: settle }}
                >
                  <span className="sr-only">Photo: {dish.alt}. </span>
                  <h3 className="text-[clamp(2.6rem,11.5vw,5rem)] leading-[0.92] tracking-[-0.05em] lg:text-[clamp(3.25rem,min(6.4vw,12svh),7.5rem)]">
                    {dish.name}
                  </h3>
                  <p className="mt-5 max-w-[34ch] text-lg lg:text-xl">{dish.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Choose a dish">
              {dishes.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className="relative min-h-11 cursor-pointer rounded-full bg-ink/8 px-4 font-semibold transition-colors hover:bg-ink/15"
                >
                  {i === active && (
                    <motion.span
                      layoutId="dish-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className={`relative transition-colors ${i === active ? 'text-white' : ''}`}>{item.tab}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
      <Board />
    </section>
  )
}
