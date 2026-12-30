import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Fragment, useRef } from 'react'
import { photo } from '../lib/photos.js'

const quote =
  'This is a picture of my son and daughter-in-law’s café, in which they serve sausage sandwiches, amongst other things.'
const words = quote.split(' ')

function Word({ children, index, progress }) {
  const start = (index / words.length) * 0.88
  const opacity = useTransform(progress, [start, start + 0.12], [0.3, 1])
  return <motion.span style={{ opacity }}>{children}</motion.span>
}

export default function Story() {
  const still = useReducedMotion()
  const photoRef = useRef(null)
  const quoteRef = useRef(null)
  const { scrollYProgress: opening } = useScroll({ target: photoRef, offset: ['start end', 'start 10%'] })
  const { scrollYProgress: reading } = useScroll({ target: quoteRef, offset: ['start 85%', 'end 50%'] })
  const clipPath = useTransform(
    opening,
    [0, 1],
    still ? ['inset(0% 0% round 0px)', 'inset(0% 0% round 0px)'] : ['inset(14% 20% round 48px)', 'inset(0% 0% round 0px)'],
  )
  const scale = useTransform(opening, [0, 1], [still ? 1 : 1.2, 1])

  return (
    <section id="story" className="scroll-mt-0 bg-ink text-white">
      <div ref={photoRef} className="bg-foam">
        <motion.div style={{ clipPath }} className="h-[70svh] overflow-hidden lg:h-svh">
          <motion.img
            {...photo('facade')}
            style={{ scale }}
            sizes="100vw"
            alt="The front of Elvira’s Café: white walls, turquoise windows and awning, tables on the pavement"
            loading="lazy"
            className="size-full object-cover object-[35%_60%]"
          />
        </motion.div>
      </div>
      <div className="shell section-y grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <div>
          <h2 className="text-[clamp(2rem,3.2vw,3.25rem)] text-aqua">The café Beryl Cook painted</h2>
          <p className="mt-6 max-w-[42ch] text-lg text-white/85">
            One of Britain’s best-loved painters put this place on canvas: the counter, the sausage sandwiches, and the
            marines from the barracks round the corner. Dogs came in too, she wrote, and “often get little treats from
            the leftovers.”
          </p>
        </div>
        <figure>
          <blockquote
            ref={quoteRef}
            className="font-display text-[clamp(1.9rem,4.4vw,4.5rem)] font-medium leading-[1.08] tracking-[-0.035em]"
          >
            “
            {still
              ? quote
              : words.map((word, i) => (
                  <Fragment key={i}>
                    {i > 0 && ' '}
                    <Word index={i} progress={reading}>
                      {word}
                    </Word>
                  </Fragment>
                ))}
            ”
          </blockquote>
          <figcaption className="mt-8 text-white/85">Beryl Cook OBE, on her painting “Elvira’s Café”</figcaption>
        </figure>
      </div>
    </section>
  )
}
