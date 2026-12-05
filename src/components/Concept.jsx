import Reveal from './Reveal.jsx'
import Counter from './Counter.jsx'

const rows = [
  {big:<Counter to={24}/>,label:'Hours',note:'The time we all have.',tone:'text-[#171411]'},
  {big:<Counter to={60} prefix="+"/>,label:'Minutes',note:'A symbolic space for what matters.',tone:'text-[#F4511E]'},
  {big:<Counter to={25}/>,label:'The 25th hour',note:'A new possibility, created by intention.',tone:'text-[#171411]'}
]
export default function Concept() {
  return <section id="concept" className="relative overflow-hidden bg-[#F5F0E8] text-[#171411]">
    <div className="section">
      <Reveal><p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.25em] text-[#8A7C70]"><span className="h-px w-9 bg-[#F4511E]"/> The idea behind the hour</p><h2 className="h-section max-w-4xl !text-[#171411]">A little more time.<br/><span className="text-[#F4511E]">A lot more life.</span></h2></Reveal>
      <Reveal delay={.1}><p className="mt-7 max-w-xl text-lg leading-relaxed text-[#70665E]">Everyone gets the same 24 hours. The 25th Hour is an invitation to rethink how you use them — and make space for the things you keep putting off.</p></Reveal>
      <ol className="mt-16 divide-y divide-black/10 border-y border-black/10">{rows.map((row,i)=><li key={row.label}><Reveal delay={i*.1} className="grid items-baseline gap-3 py-9 sm:grid-cols-[1fr_1fr] sm:gap-10 md:py-12"><div className={`font-display text-[clamp(4rem,13vw,9rem)] font-bold leading-[.85] tracking-[-.08em] ${row.tone}`}>{row.big}</div><div><p className="font-display text-2xl font-semibold">{row.label}</p><p className="mt-2 text-sm text-[#766C63]">{row.note}</p></div></Reveal></li>)}</ol>
    </div>
  </section>
}
