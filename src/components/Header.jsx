import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import sign from '../assets/elviras-sign.webp'
import { cafe } from '../content.js'

const links = [
  ['Menu', '#menu'],
  ['Our story', '#story'],
  ['Visit', '#visit'],
]

export default function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 768px)')
    const close = () => setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="mx-auto max-w-[92rem] rounded-[2rem] bg-ink/90 text-white backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between gap-6 pl-5 pr-2.5 sm:pl-7">
          <a href="#top" aria-label="Elvira’s Café, back to top" onClick={() => setOpen(false)}>
            <img src={sign} alt="" width="720" height="465" className="h-12 w-auto brightness-0 invert" />
          </a>
          <nav aria-label="Main" className="hidden gap-1 font-medium md:flex">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="rounded-full px-5 py-2.5 transition-colors hover:bg-white/12">
                {label}
              </a>
            ))}
          </nav>
          <a
            href={cafe.phoneHref}
            className="hidden min-h-11 items-center rounded-full bg-aqua px-5 font-semibold tabular-nums text-ink transition-colors hover:bg-white md:flex"
          >
            {cafe.phone}
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/12 md:hidden"
          >
            <svg viewBox="0 0 20 20" className="size-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d={open ? 'M4 4l12 12M16 4 4 16' : 'M2 7h16M2 13h16'} />
            </svg>
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-menu"
              aria-label="Mobile"
              className="overflow-hidden md:hidden"
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              exit={{ height: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="px-5 pb-6 pt-2">
                {links.map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    className="block border-t border-white/15 py-3.5 font-display text-3xl font-semibold tracking-tight"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
