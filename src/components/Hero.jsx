import { motion, useReducedMotion } from 'framer-motion'
import Clock from './Clock.jsx'

export default function Hero() {
  const reduce = useReducedMotion()
  const t = (d) => ({ initial: reduce ? false : { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: reduce ? 0 : d, ease: [0.22, 1, 0.36, 1] } })
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-8 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:pt-20">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.h1 {...t(2.7)} className="font-display text-[clamp(2.3rem,7.5vw,4.75rem)] font-bold leading-[1.04] tracking-tight">
            What if 24 hours were never enough?
          </motion.h1>
          <motion.p {...t(3)} className="mt-5 font-display text-2xl font-medium text-gold sm:text-3xl">Meet your 25th hour.</motion.p>
          <motion.p {...t(3.2)} className="lead mx-auto mt-5 lg:mx-0">
            Imagine having 60 extra minutes every day. More time to dream, create, explore and become who you always wanted to be.
          </motion.p>
          <motion.div {...t(3.45)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a href="#experience" className="btn btn-primary">Discover Your Extra Hour</a>
            <a href="#concept" className="btn btn-ghost">Explore the Concept</a>
          </motion.div>
        </div>
        <div className="order-1 mx-auto w-full max-w-[min(78vw,30rem)] lg:order-2 lg:max-w-none">
          <Clock />
        </div>
      </div>
    </section>
  )
}
