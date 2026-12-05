import {Instagram,Twitter,Youtube,Linkedin,ArrowUpRight} from 'lucide-react'
import {links} from './Navbar.jsx'
const social=[[Instagram,'Instagram'],[Twitter,'X'],[Youtube,'YouTube'],[Linkedin,'LinkedIn']]
export default function Footer(){
 return <footer className="border-t border-black/10 bg-[#F5F0E8] text-[#171411]">
  <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_auto]"><div><a href="/" className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#F4511E] font-display text-sm font-bold text-white">25</span><span className="font-display text-base font-bold tracking-[.13em]">THE 25TH HOUR</span></a><p className="mt-4 max-w-sm text-sm leading-relaxed text-[#766C63]">A fictional concept about time, ambition and the dreams we keep postponing.</p><p className="mt-6 font-display font-semibold text-[#F4511E]">Beyond 24. Beyond limits.</p></div>
   <nav aria-label="Footer"><ul className="grid grid-cols-2 gap-x-6 gap-y-1 md:grid-cols-1">{links.map(([label,href])=><li key={href}><a href={href} className="inline-block py-2 text-sm text-[#766C63] transition hover:text-[#F4511E]">{label}</a></li>)}<li><a href="/dashboard" className="inline-flex items-center gap-1 py-2 text-sm font-semibold text-[#171411] hover:text-[#F4511E]">Dashboard <ArrowUpRight size={13}/></a></li></ul></nav>
   <ul className="flex gap-3 md:items-start">{social.map(([Icon,name])=><li key={name}><a href="#home" aria-label={name} className="grid h-11 w-11 place-items-center rounded-full border border-black/15 text-[#766C63] transition hover:border-[#F4511E] hover:text-[#F4511E]"><Icon size={18}/></a></li>)}</ul>
  </div><p className="border-t border-black/10 px-5 py-6 text-center text-xs text-[#8A8077]">© {new Date().getFullYear()} THE 25TH HOUR. A fictional concept created for a UI/UX design competition.</p>
 </footer>
}
