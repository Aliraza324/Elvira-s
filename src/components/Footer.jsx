import { cafe } from '../content.js'
import { useOpeningStatus } from '../lib/useOpeningStatus.js'
import Button from './Button.jsx'
import Harbour from './Harbour.jsx'

const link = 'inline-block py-1.5 underline decoration-transparent underline-offset-4 transition-colors hover:decoration-aqua'

export default function Footer() {
  const { label } = useOpeningStatus()
  return (
    <footer id="footer" className="relative overflow-hidden bg-ink text-white">
      <div className="shell pt-[clamp(5rem,10vw,10rem)]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-[clamp(3.25rem,9vw,9.5rem)] leading-[0.92] tracking-[-0.05em]">
            The ferry
            <br />
            can wait
          </h2>
          <div className="lg:max-w-[22rem] lg:pb-3">
            <p className="text-lg text-white/85">
              Have breakfast first, then sail over to Mount Edgcumbe and walk it off.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-2 *:px-2 sm:flex sm:flex-wrap sm:gap-3 sm:*:px-7">
              <Button href={cafe.phoneHref}>Call the café</Button>
              <Button href={cafe.directions} target="_blank" rel="noreferrer" look="glass">
                Get directions
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-[1.5fr_1fr] gap-x-6 gap-y-10 border-t border-white/15 pt-10 sm:text-lg lg:mt-24 lg:grid-cols-4">
          <address className="not-italic max-sm:col-span-2">
            {cafe.street}
            <br />
            {cafe.area}
          </address>
          <p className="max-sm:col-span-2">
            {label}
            <br />
            <span className="text-white/75">Seven days a week</span>
          </p>
          <ul className="-mt-1.5">
            <li>
              <a href={cafe.phoneHref} className={link}>
                {cafe.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${cafe.email}`} className={link}>
                {cafe.email}
              </a>
            </li>
            <li>
              <a href={cafe.facebook} target="_blank" rel="noreferrer" className={link}>
                Facebook
              </a>
            </li>
          </ul>
          <ul className="-mt-1.5">
            {[
              ['Menu', '#menu'],
              ['Our story', '#story'],
              ['Visit', '#visit'],
              ['Back to top', '#top'],
            ].map(([text, href]) => (
              <li key={href}>
                <a href={href} className={link}>
                  {text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Harbour />

      <div className="bg-deep pb-8 pt-2">
        <p className="shell text-sm text-white/80">
          This is a concept demo, a design proposal rather than the official Elvira’s Café website. The café’s sign
          belongs to Elvira’s Café, and photos belong to the café and its customers.
        </p>
      </div>
    </footer>
  )
}
