import { useState } from 'react'
import { Rocket, BookOpen, Hammer, Heart } from 'lucide-react'
import Reveal from './Reveal.jsx'

const items = [
  { icon: Rocket, title: 'Pursue your dreams', text: "Build the future you've always imagined.", img: 'dream-1.jpg', glow: 'from-electric/40' },
  { icon: BookOpen, title: 'Learn something new', text: 'Discover new skills and opportunities.', img: 'dream-2.jpg', glow: 'from-gold/35' },
  { icon: Hammer, title: 'Build something meaningful', text: 'Turn your ideas into reality.', img: 'dream-3.jpg', glow: 'from-electric/30' },
  { icon: Heart, title: 'Spend time with people you love', text: 'Create memories that matter.', img: 'dream-4.jpg', glow: 'from-gold/40' }
]

function Card({ it, i }) {
  const [ok, setOk] = useState(true)
  const Icon = it.icon
  return (
    <Reveal delay={(i % 2) * 0.12} className={i % 3 === 0 ? 'md:col-span-2' : ''}>
      <article className={`group relative isolate flex min-h-[320px] overflow-hidden rounded-3xl border border-white/10 bg-navy ${i % 3 === 0 ? 'md:min-h-[420px]' : 'md:min-h-[380px]'}`}>
        {ok && <img src={`/images/${it.img}`} alt="" loading="lazy" onError={() => setOk(false)} className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-105" />}
        <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${it.glow} via-navy/60 to-ink/90`} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
        <Icon aria-hidden className="absolute right-6 top-6 text-white/15 transition duration-500 group-hover:text-gold/70 sm:right-8 sm:top-8" size={72} strokeWidth={1} />
        <div className="mt-auto p-6 sm:p-9">
          <h3 className="max-w-md text-2xl font-bold leading-tight sm:text-3xl">{it.title}</h3>
          <p className="mt-2 max-w-sm text-mist transition group-hover:text-snow">{it.text}</p>
          <span className="mt-5 block h-px w-10 bg-gold transition-all duration-500 group-hover:w-24" />
        </div>
      </article>
    </Reveal>
  )
}

export default function Dreams() {
  return (
    <section id="possibilities" className="bg-gradient-to-b from-ink via-navy/40 to-ink">
      <div className="section">
        <Reveal><h2 className="h-section max-w-3xl">One more hour. One step closer.</h2></Reveal>
        <Reveal delay={0.1}><p className="lead mt-6">Your dreams deserve more than leftover time. Imagine having an extra hour to work towards everything you've always wanted.</p></Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {items.map((it, i) => <Card key={it.title} it={it} i={i} />)}
        </div>
      </div>
    </section>
  )
}
