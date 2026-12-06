import { motion, useReducedMotion } from 'framer-motion'
import Clock from './Clock.jsx'

export default function Hero() {
  const reduce = useReducedMotion()
  const reveal = delay => ({ initial: reduce ? false : { opacity:0, y:24 }, animate:{opacity:1,y:0}, transition:{duration:.85,delay:reduce?0:delay,ease:[.22,1,.36,1]} })
  return (
    <section id="home" className="relative isolate overflow-hidden bg-[#F5F0E8]">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-20 h-[38rem] w-[38rem] rounded-full bg-[#FF5A1F]/10 blur-3xl"/>
      <div className="mx-auto grid min-h-0 max-w-[1320px] items-start gap-8 px-5 pb-12 pt-28 sm:px-8 lg:min-h-[92svh] lg:grid-cols-[.92fr_1.08fr] lg:gap-4 lg:pb-20 lg:pt-24">
        <div className="relative z-10 order-1 pb-2 lg:order-1 lg:pb-0">
          <motion.div {...reveal(.15)} className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.28em] text-[#7B7068]"><span className="h-px w-10 bg-[#F4511E]"/> A different way to think about time</motion.div>
          <motion.h1 {...reveal(.3)} className="max-w-[720px] font-display text-[clamp(3.7rem,9.5vw,8.4rem)] font-bold leading-[.82] tracking-[-.085em] text-[#141210]">
            DON'T<br/>WAIT FOR<br/><span className="relative inline-block text-[#F4511E]">MORE TIME<span aria-hidden className="absolute -bottom-1 left-1 h-2 w-[88%] -rotate-2 bg-[#F4511E]/15"/></span>.
          </motion.h1>
          <motion.p {...reveal(.48)} className="mt-8 max-w-md text-base leading-relaxed text-[#69615B] sm:text-lg">For students, learners and dreamers who keep postponing what matters. Plan your time, choose a focus and turn one intentional session into meaningful progress.</motion.p>
          <motion.div {...reveal(.62)} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="/dashboard" className="btn btn-primary !bg-[#F4511E] !text-white hover:!bg-[#D9410D]">Enter your 25th hour <span aria-hidden>↗</span></a>
            <a href="#concept" className="btn !border-[#CFC4B7] !text-[#211D19] hover:!border-[#F4511E]">Explore the idea</a>
          </motion.div>
          <motion.div {...reveal(.78)} className="mt-14 flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[.2em] text-[#8A8077]"><span>Beyond 24.</span><span className="h-px w-12 bg-[#F4511E]"/><span>Beyond limits.</span></motion.div>
        </div>
        <motion.div {...reveal(.35)} className="relative order-2 mx-auto w-full max-w-full lg:order-2 lg:mt-[2.8rem] lg:max-w-none">
          <motion.div
            aria-hidden
            initial={reduce ? false : { opacity: 0, scale: .72 }}
            animate={reduce ? { opacity: .35, scale: 1 } : { opacity: [0, .75, .3], scale: [ .72, 1.08, 1.18 ] }}
            transition={{ duration: 1.55, delay: reduce ? 0 : .12, times: [0, .55, 1], ease: 'easeOut' }}
            className="absolute inset-[4%] rounded-full bg-[radial-gradient(circle,rgba(244,81,30,.34)_0%,rgba(244,81,30,.12)_48%,transparent_72%)] blur-[48px]"
          />
          <motion.div
            initial={reduce ? false : { opacity: 0, clipPath: 'circle(0% at 50% 50%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 50% 50%)' }}
            transition={{ duration: 1.25, delay: reduce ? 0 : .18, ease: [.22, 1, .36, 1] }}
            className="relative flex flex-col items-center rounded-[2rem] border border-black/5 bg-[#EAE1D6] px-3 pb-4 pt-14 shadow-[0_35px_90px_-48px_rgba(71,38,20,.4)] sm:rounded-[2.5rem] sm:p-8"
          >
            <div className="absolute right-2 top-[19%] h-20 w-20 rounded-full border border-[#F4511E]/30 sm:-right-7 sm:h-40 sm:w-40"/>
            <div className="absolute left-2 bottom-[18%] h-16 w-16 rounded-full border border-black/10 sm:-left-8 sm:h-28 sm:w-28"/>
            <Clock className="relative z-10 mx-auto w-full max-w-[26rem]"/>
            <div className="relative z-10 mt-3 flex w-full flex-col items-center justify-center gap-2 border-t border-black/10 px-1 pt-4 text-center text-[8px] font-bold uppercase tracking-[.16em] text-[#82776D] sm:mt-5 sm:flex-row sm:justify-between sm:gap-3 sm:px-2 sm:text-left sm:text-[9px] sm:tracking-[.2em]"><span>01 / Reimagine</span><span className="text-right">60 minutes · Infinite possibility</span></div>
          </motion.div>
          <div className="absolute right-3 top-3 z-20 rounded-full bg-[#F4511E] px-3 py-1.5 text-[8px] font-bold uppercase tracking-[.14em] text-white shadow-xl sm:-right-5 sm:top-12 sm:px-4 sm:py-2 sm:text-[9px] sm:tracking-[.18em]">A new perspective ↗</div>
        </motion.div>
      </div>
      <div className="mx-auto flex max-w-[1320px] items-center justify-between border-t border-black/10 px-5 py-5 text-[9px] font-bold uppercase tracking-[.2em] text-[#81766D] sm:px-8"><span>Time is your greatest resource</span><span>Scroll to explore ↓</span></div>
    </section>
  )
}
