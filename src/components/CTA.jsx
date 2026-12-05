import { motion, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal.jsx'

export default function CTA() {
  const reduce = useReducedMotion()
  return (
    <section id="cta" className="relative isolate overflow-hidden">
      <motion.div aria-hidden className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[min(120vw,50rem)] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(67,139,255,.22), rgba(199,166,107,.06) 45%, transparent 68%)' }}
        animate={reduce ? undefined : { scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
      <svg aria-hidden viewBox="0 0 400 400" className="absolute left-1/2 top-1/2 -z-10 w-[min(110vw,44rem)] -translate-x-1/2 -translate-y-1/2 opacity-[.14]">
        <circle cx="200" cy="200" r="190" fill="none" stroke="#C7A66B" strokeWidth="1" />
        <circle cx="200" cy="200" r="140" fill="none" stroke="#438BFF" strokeWidth="1" />
        <g className="hand" style={{ animationDuration: '90s' }}><line x1="200" y1="200" x2="200" y2="30" stroke="#F5F7FF" strokeWidth="1.5" /></g>
      </svg>
      <div className="mx-auto flex min-h-[85svh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center sm:px-8">
        <Reveal><h2 className="h-section">Your dreams are waiting.</h2></Reveal>
        <Reveal delay={0.1}><p className="mt-4 font-display text-2xl text-gold sm:text-3xl">What are you waiting for?</p></Reveal>
        <Reveal delay={0.2}><p className="lead mx-auto mt-6">Give yourself the time to imagine something extraordinary.</p></Reveal>
        <Reveal delay={0.3}><a href="#experience" className="btn btn-primary mt-10 !min-h-[56px] !px-8">Explore Your 25th Hour</a></Reveal>
      </div>
    </section>
  )
}
