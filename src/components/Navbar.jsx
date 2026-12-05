import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

export const links = [
  ['Home', '#home'], ['The Concept', '#concept'], ['Possibilities', '#possibilities'], ['Experience', '#experience'], ['About', '#about']
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 24)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition duration-500 ${solid || open ? 'bg-ink/80 backdrop-blur-md border-b border-white/5' : 'border-b border-transparent'}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="/" className="font-display text-base font-bold tracking-[0.18em]" onClick={() => setOpen(false)}>
          THE 25<span className="text-gold">TH</span> HOUR
        </a>
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map(([l, h]) => (
            <li key={h}><a href={h} className="group relative py-2 text-sm text-mist transition hover:text-snow">
              {l}<span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
            </a></li>
          ))}
          <li><a href="/dashboard" className="py-2 text-sm font-semibold text-gold transition hover:text-snow">Dashboard</a></li>
        </ul>
        <a href="/dashboard" className="btn btn-primary hidden !min-h-[40px] !px-5 !text-sm lg:inline-flex">Open Dashboard</a>
        <button className="grid h-11 w-11 place-items-center rounded-full border border-white/10 lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-16 flex h-[calc(100dvh-4rem)] flex-col justify-between bg-ink px-5 pb-10 pt-8 lg:hidden">
            <ul className="space-y-1">
              {links.map(([l, h]) => (
                <li key={h}><a href={h} onClick={() => setOpen(false)} className="block border-b border-white/5 py-4 font-display text-3xl font-medium">{l}</a></li>
              ))}
              <li><a href="/dashboard" onClick={() => setOpen(false)} className="block border-b border-white/5 py-4 font-display text-3xl font-medium text-gold">Dashboard</a></li>
            </ul>
            <a href="/dashboard" onClick={() => setOpen(false)} className="btn btn-primary w-full">Open Dashboard</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
