import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
// Inlined, so the sign is there on the very first frame
import sign from '../assets/sign-mask.webp?inline'
import { usePageLoad } from '../lib/usePageLoad.js'

const mask = {
  maskImage: `url("${sign}")`,
  WebkitMaskImage: `url("${sign}")`,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
}

/** The café's sign fills with water as the page loads, then the tide goes out. */
export default function Loader({ onDone }) {
  const progress = usePageLoad()
  const [open, setOpen] = useState(true)

  useEffect(() => {
    if (progress < 1) return
    const timer = setTimeout(() => {
      setOpen(false)
      onDone()
    }, 420)
    return () => clearTimeout(timer)
  }, [progress, onDone])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="status"
          className="fixed inset-0 z-[100] grid place-items-center bg-deep"
          exit={{ y: '-115%', opacity: [1, 1, 0.98] }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
        >
          <span className="sr-only">Loading Elvira’s Café</span>
          <div aria-hidden="true" className="relative aspect-[720/465] w-[min(62vw,22rem)]" style={mask}>
            <div className="absolute inset-0 bg-white/15" />
            <motion.div
              className="absolute inset-x-0 bottom-0 h-full"
              initial={{ y: '100%' }}
              animate={{ y: `${(1 - progress) * 100}%` }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.svg
                viewBox="0 0 400 20"
                preserveAspectRatio="none"
                className="absolute bottom-[calc(100%-1px)] left-0 h-5 w-[200%] text-aqua"
                animate={{ x: ['0%', '-50%'] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
              >
                <path d="M0 10q25-16 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0v10H0Z" fill="currentColor" />
              </motion.svg>
              <div className="h-full bg-aqua" />
            </motion.div>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 10"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-[calc(100%-1px)] h-[14svh] w-full text-deep"
          >
            <path d="M0 0h100C78 13 22 13 0 0Z" fill="currentColor" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
