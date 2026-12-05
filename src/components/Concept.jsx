import Reveal from './Reveal.jsx'
import Counter from './Counter.jsx'

const rows = [
  { big: <Counter to={24} />, label: 'Hours', note: 'The time we all have.', tone: 'text-snow' },
  { big: <Counter to={60} prefix="+" />, label: 'Minutes', note: 'An opportunity to do more.', tone: 'text-electric' },
  { big: <Counter to={25} />, label: 'The 25th hour', note: 'A new possibility.', tone: 'text-gold' }
]

export default function Concept() {
  return (
    <section id="concept" className="section">
      <Reveal><h2 className="h-section max-w-3xl">24 + 1 = Possibilities.</h2></Reveal>
      <Reveal delay={0.1}><p className="lead mt-6">Everyone gets the same day. The idea is simple: what would you do if it were just a little bigger?</p></Reveal>
      <ol className="mt-14 divide-y divide-white/10 border-y border-white/10">
        {rows.map((r, i) => (
          <li key={r.label}>
            <Reveal delay={i * 0.12} className="grid items-baseline gap-2 py-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-10 md:py-12">
              <div className={`font-display text-[clamp(3.5rem,13vw,8rem)] font-bold leading-none tracking-tighter ${r.tone}`}>{r.big}</div>
              <div>
                <p className="font-display text-xl font-medium sm:text-2xl">{r.label}</p>
                <p className="mt-1 text-mist">{r.note}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
