import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
const ticks=Array.from({length:60},(_,i)=>i)
export default function Clock({className='',delay=.3,swapAt=2.6}) {
  const reduce=useReducedMotion()
  const [n,setN]=useState(reduce?25:24)
  useEffect(()=>{if(reduce)return;const t=setTimeout(()=>setN(25),swapAt*1000);return()=>clearTimeout(t)},[reduce,swapAt])
  const k=reduce?0:1
  return <div className={`relative aspect-square ${className}`}>
    <motion.div aria-hidden className="absolute inset-[-18%] rounded-full" style={{background:'radial-gradient(circle,rgba(244,81,30,.23),rgba(244,81,30,0) 64%)'}} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:2*k,delay}}/>
    <svg viewBox="0 0 400 400" role="img" aria-label="A clock whose display changes from 24 to 25" className="relative h-full w-full">
      <circle cx="200" cy="200" r="150" fill="#171411" stroke="#2A2520" strokeWidth="1.5"/>
      <motion.circle cx="200" cy="200" r="186" fill="none" stroke="#F4511E" strokeWidth="2.5" strokeLinecap="round" transform="rotate(-90 200 200)" style={{filter:'drop-shadow(0 0 7px rgba(244,81,30,.65))'}} initial={{pathLength:reduce?1:0}} animate={{pathLength:1}} transition={{duration:1.8*k,delay:delay+.2,ease:'easeInOut'}}/>
      <motion.g initial={{opacity:0}} animate={{opacity:1}} transition={{duration:1.2*k,delay:delay+1*k}}>{ticks.map(i=><line key={i} x1="200" y1={i%5===0?32:38} x2="200" y2="46" transform={`rotate(${i*6} 200 200)`} stroke={i===0?'#FF8A60':i%5===0?'#F5F0E8':'#8E8277'} strokeWidth={i===0?3:i%5===0?2:1} strokeLinecap="round" opacity={i%5===0?.9:.5}/>)}</motion.g>
      <motion.g initial={{opacity:0}} animate={{opacity:1}} transition={{duration:1*k,delay:delay+1.2*k}}><g className="hand" style={{animationDuration:'1500s'}}><line x1="200" y1="200" x2="200" y2="112" stroke="#FF8A60" strokeWidth="5" strokeLinecap="round"/></g><g className="hand" style={{animationDuration:'120s'}}><line x1="200" y1="214" x2="200" y2="72" stroke="#F5F0E8" strokeWidth="3" strokeLinecap="round"/></g><g className="hand" style={{animationDuration:'20s'}}><line x1="200" y1="220" x2="200" y2="60" stroke="#F4511E" strokeWidth="1.5" strokeLinecap="round"/></g><circle cx="200" cy="200" r="7" fill="#F4511E"/><circle cx="200" cy="200" r="2.5" fill="#171411"/></motion.g>
      <AnimatePresence mode="wait"><motion.text key={n} x="200" y="288" textAnchor="middle" fontFamily="Space Grotesk,sans-serif" fontSize="46" fontWeight="700" fill={n===25?'#FF8A60':'#F5F0E8'} initial={{opacity:0,y:reduce?0:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduce?0:-8}} transition={{duration:.5}}>{n}</motion.text></AnimatePresence>
      <text x="200" y="312" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="10" letterSpacing="3" fill="#A69A8F">HOURS</text>
    </svg>
  </div>
}
