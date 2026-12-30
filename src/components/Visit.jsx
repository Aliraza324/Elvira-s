import { motion } from 'motion/react'
import { cafe, hours } from '../content.js'
import { photo } from '../lib/photos.js'
import { formatTime, useOpeningStatus } from '../lib/useOpeningStatus.js'
import Button from './Button.jsx'

// The chart runs 7 AM to 3 PM
const START = 420
const SPAN = 480
const percent = (minutes) => ((minutes - START) / SPAN) * 100
const week = [1, 2, 3, 4, 5, 6, 0]

function Hours() {
  const { today, now, isOpen, label } = useOpeningStatus()
  return (
    <div>
      <h3 className="text-3xl">{label}</h3>
      <ul className="mt-6 space-y-5 sm:space-y-2">
        {week.map((d, i) => {
          const { day, open, close } = hours[d]
          const current = d === today
          return (
            <li key={day} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 sm:grid-cols-[6.5rem_minmax(0,1fr)]">
              <span className={current ? 'font-extrabold' : 'font-medium'}>{day}</span>
              {/* Phones: times beside the day, with a slim bar underneath */}
              <span className={`tabular-nums sm:hidden ${current ? 'font-extrabold' : 'font-medium'}`}>
                {formatTime(open)} to {formatTime(close)}
              </span>
              <span className="relative col-span-2 block h-2.5 rounded-full bg-ink/8 sm:col-span-1 sm:h-10">
                <motion.span
                  className={`absolute inset-y-0 flex origin-left items-center justify-center whitespace-nowrap rounded-full px-3 text-sm font-bold tabular-nums ${
                    current ? 'bg-ink text-white' : 'bg-aqua text-ink'
                  }`}
                  style={{ left: `${percent(open)}%`, width: `${percent(close) - percent(open)}%` }}
                  initial={{ clipPath: 'inset(0 100% 0 0 round 99px)' }}
                  whileInView={{ clipPath: 'inset(0 0% 0 0 round 99px)' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="max-sm:hidden">
                    {formatTime(open)} to {formatTime(close)}
                  </span>
                </motion.span>
                {current && isOpen && (
                  <span
                    aria-hidden="true"
                    className="absolute size-3.5 -translate-x-1/2 max-sm:top-1/2 max-sm:-translate-y-1/2 sm:-bottom-1.5 rounded-full bg-yolk ring-3 ring-foam"
                    style={{ left: `${percent(now)}%` }}
                  />
                )}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default function Visit() {
  return (
    <section id="visit" className="section-y">
      <div className="shell">
        <h2 className="title max-w-[14ch]">Look for the turquoise awning</h2>
        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <img
              {...photo('front')}
              sizes="(min-width: 1024px) 42vw, 90vw"
              alt="Elvira’s Café seen from across Admiral’s Hard"
              loading="lazy"
              className="aspect-[3/2] w-full rounded-3xl object-cover object-[50%_70%]"
            />
            <address className="mt-8 not-italic">
              <p className="font-display text-3xl font-semibold leading-tight tracking-tight">{cafe.street}</p>
              <p className="mt-1 text-lg">{cafe.area}</p>
              <p className="mt-4 flex flex-col items-start gap-1 text-lg font-semibold">
                <a href={cafe.phoneHref} className="py-1 underline decoration-teal decoration-2 underline-offset-4">
                  {cafe.phone}
                </a>
                <a
                  href={`mailto:${cafe.email}`}
                  className="py-1 underline decoration-teal decoration-2 underline-offset-4"
                >
                  {cafe.email}
                </a>
              </p>
            </address>
            <Button href={cafe.directions} target="_blank" rel="noreferrer" look="ink" className="mt-7">
              Get directions
            </Button>
          </div>
          <div>
            <Hours />
            <img
              {...photo('inside')}
              sizes="(min-width: 1024px) 42vw, 90vw"
              alt="Inside the café: teal counter, long wooden table and white metal chairs"
              loading="lazy"
              className="mt-10 aspect-[3/2] w-full rounded-3xl object-cover object-[50%_62%]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
