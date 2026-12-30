import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { cafe } from '../content.js'
import { photo } from '../lib/photos.js'
import { useOpeningStatus } from '../lib/useOpeningStatus.js'
import Button from './Button.jsx'

const settle = [0.16, 1, 0.3, 1]
const lines = ['Fill up before', 'the ferry']

export default function Hero({ ready }) {
  const still = useReducedMotion()
  const { label, isOpen } = useOpeningStatus()
  const { scrollY } = useScroll()
  const covered = useTransform(scrollY, (y) => Math.min(y / window.innerHeight, 1))
  const rotate = useTransform(covered, [0, 1], [0, still ? 0 : 45])
  const scale = useTransform(covered, [0, 1], [1, still ? 1 : 0.92])
  const shade = useTransform(covered, [0, 1], [0, 0.3])

  const rise = (delay) => ({
    initial: { y: 28, opacity: 0 },
    animate: ready ? { y: 0, opacity: 1 } : undefined,
    transition: { duration: 0.8, delay, ease: settle },
  })

  return (
    <section
      className="isolate min-h-svh overflow-hidden bg-ink text-white [background-image:radial-gradient(ellipse_70%_60%_at_50%_88%,#15747a_0%,transparent_100%)] [@media(min-height:600px)]:sticky [@media(min-height:600px)]:top-0"
    >
      <motion.div style={{ scale }} className="relative flex min-h-svh origin-top flex-col">
      <div className="shell relative z-10 pt-28 xl:pt-[max(6.5rem,12svh)] xl:text-center">
        <h1 className="text-[clamp(3.25rem,min(10.6vw,21svh),12rem)] leading-[0.9] tracking-[-0.05em]">
          {lines.map((line, i) => (
            <span key={line} className="-mb-[0.16em] block overflow-hidden pb-[0.2em]">
              <motion.span
                className="block"
                initial={{ y: '115%' }}
                animate={ready ? { y: 0 } : undefined}
                transition={{ duration: 1, delay: 0.1 + i * 0.1, ease: settle }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
      </div>

      <div className="shell relative z-10 mt-7 flex flex-col gap-7 xl:absolute xl:inset-x-0 xl:bottom-10 xl:mt-0 xl:max-w-none xl:flex-row xl:items-end xl:justify-between">
        <motion.div {...rise(0.45)} className="xl:w-[13rem]">
          <p className="max-w-[24rem] text-lg text-white/90">
            Big breakfasts and proper coffee on Admiral’s Hard, by the Cremyll Ferry.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-2 *:px-2 sm:flex sm:flex-wrap sm:gap-3 sm:*:px-7">
            <Button href="#menu">See the menu</Button>
            <Button href={cafe.phoneHref} look="glass" className="xl:hidden">
              Call the café
            </Button>
          </div>
        </motion.div>
        <motion.div {...rise(0.55)} className="xl:w-[14.5rem] xl:text-right">
          <p className="text-balance font-semibold">
            <span
              aria-hidden="true"
              className={`mr-2.5 inline-block size-2.5 rounded-full ${isOpen ? 'bg-aqua' : 'bg-white/40'}`}
            />
            {label}
          </p>
          <p className="mt-1 text-white/75 max-xl:hidden">{cafe.street}, Plymouth</p>
        </motion.div>
      </div>

      {/* The plate sits half below the fold and turns with the scroll */}
      <motion.div
        className="relative mx-auto -mb-[34vw] mt-auto w-[118vw] max-w-[60rem] -translate-x-[9vw] pt-8 sm:w-[96vw] sm:translate-x-0 lg:-mb-[17vw] lg:w-[62vw] lg:max-w-none xl:-mb-[15vw] xl:w-[min(54vw,96svh)] xl:pt-7"
        initial={{ y: '75%', rotate: -80 }}
        animate={ready ? { y: 0, rotate: 0 } : undefined}
        transition={{ duration: 1.5, ease: settle }}
      >
        <motion.img
          {...photo('grilled')}
          sizes="(min-width: 1024px) 62vw, 120vw"
          alt="Breakfast at Elvira’s: egg, sausage, beans, grilled tomatoes, a hash brown and toast"
          width="1200"
          height="1000"
          fetchPriority="high"
          style={{ rotate }}
          className="w-full drop-shadow-[0_30px_40px_rgb(1_18_22/0.55)]"
        />
      </motion.div>
      </motion.div>
      <motion.div aria-hidden="true" style={{ opacity: shade }} className="pointer-events-none absolute inset-0 z-20 bg-ink" />
    </section>
  )
}
