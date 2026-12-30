import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'
import { cafe } from '../content.js'

/** Call and directions stay in thumb reach between the hero and the footer. */
export default function MobileBar() {
  const [shown, setShown] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => {
    const footer = document.getElementById('footer')
    setShown(y > window.innerHeight * 0.7 && footer.getBoundingClientRect().top > window.innerHeight * 0.8)
  })

  return (
    <AnimatePresence>
      {shown && (
        <motion.nav
          aria-label="Quick actions"
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 grid grid-cols-2 gap-1.5 rounded-full bg-ink p-1.5 font-semibold text-white shadow-[0_10px_30px_rgb(5_39_45/0.35)] md:hidden"
          initial={{ y: 90 }}
          animate={{ y: 0 }}
          exit={{ y: 90 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <a href={cafe.phoneHref} className="grid min-h-12 place-items-center rounded-full bg-aqua text-ink">
            Call
          </a>
          <a
            href={cafe.directions}
            target="_blank"
            rel="noreferrer"
            className="grid min-h-12 place-items-center rounded-full"
          >
            Directions
          </a>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
