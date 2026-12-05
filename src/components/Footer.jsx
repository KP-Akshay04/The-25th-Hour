import { Instagram, Twitter, Youtube, Linkedin } from 'lucide-react'
import { links } from './Navbar.jsx'

const social = [[Instagram, 'Instagram'], [Twitter, 'X'], [Youtube, 'YouTube'], [Linkedin, 'LinkedIn']]

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_auto]">
        <div>
          <p className="font-display text-lg font-bold tracking-[0.18em]">THE 25<span className="text-gold">TH</span> HOUR</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-mist">A fictional concept about time, ambition and the dreams we keep postponing.</p>
          <p className="mt-6 font-display text-gold">Beyond 24. Beyond limits.</p>
        </div>
        <nav aria-label="Footer"><ul className="grid grid-cols-2 gap-x-6 gap-y-1 md:grid-cols-1">
          {links.map(([l, h]) => <li key={h}><a href={h} className="inline-block py-2 text-sm text-mist transition hover:text-snow">{l}</a></li>)}
        </ul></nav>
        <ul className="flex gap-3 md:items-start">
          {social.map(([Icon, name]) => (
            <li key={name}><a href="#home" aria-label={name} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-mist transition hover:border-gold/60 hover:text-gold"><Icon size={18} /></a></li>
          ))}
        </ul>
      </div>
      <p className="border-t border-white/5 px-5 py-6 text-center text-xs text-mist">© {new Date().getFullYear()} THE 25TH HOUR. A fictional concept created for a UI/UX design competition.</p>
    </footer>
  )
}
