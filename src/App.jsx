import { MotionConfig } from 'motion/react'
import { useState } from 'react'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Loader from './components/Loader.jsx'
import Menu from './components/Menu.jsx'
import MobileBar from './components/MobileBar.jsx'
import Reviews from './components/Reviews.jsx'
import Story from './components/Story.jsx'
import Visit from './components/Visit.jsx'

export default function App() {
  const [ready, setReady] = useState(false)
  return (
    <MotionConfig reducedMotion="user">
      <Loader onDone={() => setReady(true)} />
      <a
        href="#menu"
        className="fixed left-4 top-2 z-[60] -translate-y-20 rounded-full bg-aqua px-5 py-3 font-semibold text-ink focus:translate-y-0"
      >
        Skip to the menu
      </a>
      <Header />
      <main>
        {/* The hero stays put while the menu slides up over it */}
        <div id="top" className="relative bg-ink">
          <Hero ready={ready} />
          <Menu />
        </div>
        <Story />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <MobileBar />
    </MotionConfig>
  )
}
