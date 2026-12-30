import { motion } from 'motion/react'
import { reviews } from '../content.js'

const reveal = {
  initial: { y: 40, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  viewport: { once: true, amount: 0.3 },
}

export default function Reviews() {
  const { lead, rest } = reviews
  return (
    <section aria-label="Reviews" className="section-y bg-aqua">
      <div className="shell">
        <motion.figure {...reveal} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <blockquote className="max-w-[14ch] font-display text-[clamp(3rem,9vw,9.5rem)] font-semibold leading-[0.94] tracking-[-0.05em]">
            “{lead.text}”
          </blockquote>
          <figcaption className="mt-6 text-lg">
            <span className="font-bold">{lead.by}</span>, {lead.when}
          </figcaption>
        </motion.figure>
        <div className="mt-14 grid gap-8 md:grid-cols-3 lg:mt-24 lg:gap-14">
          {rest.map((review) => (
            <figure key={review.by} className="border-t border-ink/25 pt-6">
              <blockquote className="text-xl font-medium leading-snug">“{review.text}”</blockquote>
              <figcaption className="mt-4">
                <span className="font-bold">{review.by}</span>, {review.when}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-14 font-display text-2xl font-semibold leading-tight tracking-tight lg:text-3xl">
          Rated 4.7 on Google and 4.4 on Tripadvisor
        </p>
      </div>
    </section>
  )
}
