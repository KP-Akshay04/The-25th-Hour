import { motion, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal.jsx'

const steps = [
  ['01', 'Discover', 'Explore the concept of an additional hour.'],
  ['02', 'Choose', 'Decide what deserves your extra time.'],
  ['03', 'Imagine', 'Discover the possibilities of investing time in your dreams.']
]

export default function HowItWorks() {
  const reduce = useReducedMotion()
  return (
    <section id="about" className="section">
      <Reveal><h2 className="h-section max-w-3xl">Three steps. A new possibility.</h2></Reveal>
      <div className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
        <motion.div aria-hidden className="absolute left-[1.35rem] top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-electric to-gold md:left-0 md:top-[1.35rem] md:h-px md:w-full md:origin-left md:bg-gradient-to-r"
          initial={reduce ? false : { scaleY: 0, scaleX: 0 }} whileInView={{ scaleY: 1, scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: 'easeInOut' }} />
        {steps.map(([n, t, d], i) => (
          <Reveal key={n} delay={i * 0.15} className="relative pl-16 md:pl-0 md:pt-16">
            <span className="absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-full border border-gold/60 bg-ink font-display text-sm font-bold text-gold">{n}</span>
            <h3 className="text-2xl font-bold">{t}</h3>
            <p className="mt-2 max-w-xs text-mist">{d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
