import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'

export const links = [
  ['Home', '#home'], ['The Concept', '#concept'], ['Possibilities', '#possibilities'], ['Experience', '#experience'], ['About', '#about']
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 24)
    f(); window.addEventListener('scroll', f, { passive:true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [open])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition duration-300 ${solid||open?'border-black/10 bg-[#F5F0E8]/95 shadow-sm backdrop-blur-xl':'border-black/5 bg-[#F5F0E8]/85 backdrop-blur-md'}`}>
      <nav className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="/" onClick={()=>setOpen(false)} className="flex items-center gap-3 text-[#171411]"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#F4511E] font-display text-sm font-bold text-white">25</span><span className="font-display text-sm font-bold tracking-[.13em] sm:text-base">THE 25TH HOUR</span></a>
        <ul className="hidden items-center gap-7 lg:flex">{links.map(([label,href])=><li key={href}><a href={href} className="group relative rounded-full px-3 py-2 text-[11px] font-semibold text-[#6C6259] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F4511E]/10 hover:text-[#D9410D] hover:shadow-[0_4px_14px_-8px_rgba(244,81,30,.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F4511E]">{label}</a></li>)}<li><a href="/dashboard" className="rounded-full px-3 py-2 text-[11px] font-semibold text-[#171411] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F4511E]/10 hover:text-[#D9410D] hover:shadow-[0_4px_14px_-8px_rgba(244,81,30,.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F4511E]">Dashboard</a></li></ul>
        <a href="/dashboard" className="btn hidden !min-h-[42px] !bg-[#171411] !px-5 !text-xs !text-white hover:!bg-[#F4511E] lg:inline-flex">Open workspace <ArrowUpRight size={14}/></a>
        <button className="grid h-10 w-10 place-items-center rounded-full border border-black/15 text-[#171411] lg:hidden" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={()=>setOpen(!open)}>{open?<X size={19}/>:<Menu size={19}/>}</button>
      </nav>
      <AnimatePresence>{open&&<motion.div id="mobile-menu" initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} className="fixed inset-x-0 top-[76px] flex h-[calc(100dvh-76px)] flex-col justify-between bg-[#F5F0E8] px-5 pb-10 pt-8 lg:hidden"><ul className="space-y-1">{links.map(([label,href])=><li key={href}><a href={href} onClick={()=>setOpen(false)} className="block rounded-xl border-b border-black/10 px-3 py-4 font-display text-3xl font-semibold text-[#171411] transition-colors hover:bg-[#F4511E]/10 hover:text-[#D9410D]">{label}</a></li>)}<li><a href="/dashboard" onClick={()=>setOpen(false)} className="block border-b border-black/10 py-4 font-display text-3xl font-semibold text-[#F4511E]">Dashboard</a></li></ul><a href="/dashboard" onClick={()=>setOpen(false)} className="btn w-full !bg-[#F4511E] !text-white">Open workspace <ArrowUpRight size={16}/></a></motion.div>}</AnimatePresence>
    </header>
  )
}
