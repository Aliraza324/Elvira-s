import { useEffect, useState } from 'react'
import { photo } from './photos.js'

const MIN_MS = 1100
const MAX_MS = 5000

function loadHero() {
  const image = new Image()
  image.sizes = '(min-width: 1024px) 62vw, 120vw'
  image.srcset = photo('grilled').srcSet
  return image.decode()
}

function windowLoaded() {
  if (document.readyState === 'complete') return Promise.resolve()
  return new Promise((resolve) => window.addEventListener('load', resolve, { once: true }))
}

/** Progress from 0 to 1 as the fonts, hero photo and page finish loading. */
export function usePageLoad() {
  const [progress, setProgress] = useState(0.12)

  useEffect(() => {
    let live = true
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
    const jobs = [
      document.fonts.load('600 1em "Funnel Display Variable"'),
      document.fonts.load('1em "Figtree Variable"'),
      loadHero(),
      windowLoaded(),
      wait(MIN_MS * 0.45),
      wait(MIN_MS),
    ]
    let finished = 0
    const step = () => {
      finished += 1
      // The last step is held back until everything has settled.
      if (live) setProgress(Math.min(0.92, 0.12 + (finished / jobs.length) * 0.8))
    }
    const all = Promise.allSettled(jobs.map((job) => job.then(step, step)))
    // A slow connection never traps anyone behind the loader.
    Promise.race([all, wait(MAX_MS)]).then(() => live && setProgress(1))
    return () => {
      live = false
    }
  }, [])

  return progress
}
