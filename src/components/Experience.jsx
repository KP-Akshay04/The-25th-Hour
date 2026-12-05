import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Rocket, BookOpen, Heart, Sprout, Play, Pause, RotateCcw } from 'lucide-react'
import Reveal from './Reveal.jsx'

const TOTAL = 3600
const options = [
  { id: 'dreams', label: 'Pursue Dreams', icon: Rocket, msg: 'Sixty minutes is enough to take the first real step. Start the thing you keep postponing.' },
  { id: 'learning', label: 'Learning', icon: BookOpen, msg: 'One focused hour a day adds up. Pick a skill and give it your full attention.' },
  { id: 'family', label: 'Family Time', icon: Heart, msg: 'Put the phone down. An hour with the people you love is never wasted.' },
  { id: 'growth', label: 'Self Growth', icon: Sprout, msg: 'Walk, write, breathe, reflect. Invest this hour in who you are becoming.' }
]
const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

export default function Experience() {
  const [sel, setSel] = useState(options[0])
  const [left, setLeft] = useState(TOTAL)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setLeft((l) => (l <= 1 ? 0 : l - 1)), 1000)
    return () => clearInterval(id)
  }, [running])
  useEffect(() => { if (left === 0) setRunning(false) }, [left])

  const done = left === 0
  const C = 2 * Math.PI * 130
  const reset = () => { setRunning(false); setLeft(TOTAL) }

  return (
    <section id="experience" className="section">
      <Reveal><h2 className="h-section max-w-3xl">Your extra hour. Your choice.</h2></Reveal>
      <Reveal delay={0.1}>
        <div className="mt-12 grid gap-10 rounded-[2rem] border border-white/10 bg-navy/60 p-5 sm:p-10 lg:grid-cols-2 lg:gap-14">
          <div className="grid place-items-center">
            <div className="relative aspect-square w-full max-w-[22rem]">
              <svg viewBox="0 0 300 300" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
                <circle cx="150" cy="150" r="130" fill="none" stroke="#080E1B" strokeWidth="6" />
                <circle cx="150" cy="150" r="130" fill="none" stroke={done ? '#C7A66B' : '#438BFF'} strokeWidth="6" strokeLinecap="round"
                  strokeDasharray={C} strokeDashoffset={C * (1 - left / TOTAL)} style={{ transition: 'stroke-dashoffset 1s linear, stroke .5s', filter: 'drop-shadow(0 0 6px rgba(67,139,255,.6))' }} />
              </svg>
              <div className="absolute inset-0 grid place-content-center text-center">
                <p className="font-display text-[clamp(2.8rem,12vw,4.5rem)] font-bold tabular-nums leading-none" role="timer" aria-label={`${fmt(left)} remaining`}>{fmt(left)}</p>
                <p className="mt-2 text-xs text-mist">{done ? 'Hour complete' : running ? 'In progress' : 'Ready when you are'}</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {!running
                ? <button className="btn btn-primary" onClick={() => { if (done) setLeft(TOTAL); setRunning(true) }}><Play size={18} /> {left < TOTAL && !done ? 'Resume' : 'Start'}</button>
                : <button className="btn btn-primary" onClick={() => setRunning(false)}><Pause size={18} /> Pause</button>}
              <button className="btn btn-ghost" onClick={reset} disabled={left === TOTAL && !running}><RotateCcw size={18} /> Reset</button>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div role="radiogroup" aria-label="Choose how to spend your extra hour" className="grid grid-cols-2 gap-3">
              {options.map((o) => {
                const on = sel.id === o.id, Icon = o.icon
                return (
                  <button key={o.id} role="radio" aria-checked={on} onClick={() => setSel(o)}
                    className={`relative flex min-h-[88px] flex-col items-start justify-between rounded-2xl border p-4 text-left transition duration-300 ${on ? 'border-electric bg-electric/10 shadow-[0_0_28px_-6px_rgba(67,139,255,.7)]' : 'border-white/10 hover:border-white/30'}`}>
                    <Icon size={22} className={on ? 'text-electric' : 'text-mist'} />
                    <span className="mt-3 text-sm font-semibold sm:text-base">{o.label}</span>
                  </button>
                )
              })}
            </div>
            <div className="mt-8 min-h-[9rem] border-l-2 border-gold pl-5" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div key={sel.id + done} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.35 }}>
                  <p className="font-display text-xl font-medium leading-snug sm:text-2xl">
                    {done ? `That's your hour of ${sel.label.toLowerCase()}. What will you do with the next one?` : sel.msg}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="mt-6 text-xs leading-relaxed text-mist">A demonstration timer for a fictional concept. It only runs when you press Start, and it doesn't create extra time.</p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
