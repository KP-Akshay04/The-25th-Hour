import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const ticks = Array.from({ length: 60 }, (_, i) => i)

export default function Clock({ className = '', delay = 0.3, swapAt = 2.6 }) {
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? 25 : 24)
  useEffect(() => {
    if (reduce) return
    const t = setTimeout(() => setN(25), swapAt * 1000)
    return () => clearTimeout(t)
  }, [reduce, swapAt])
  const k = reduce ? 0 : 1

  return (
    <div className={`relative aspect-square ${className}`}>
      <motion.div aria-hidden className="absolute inset-[-18%] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(67,139,255,.26), rgba(67,139,255,0) 62%)' }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 * k, delay }} />
      <svg viewBox="0 0 400 400" role="img" aria-label="A clock whose display changes from 24 to 25" className="relative h-full w-full">
        <circle cx="200" cy="200" r="150" fill="#080E1B" stroke="#111B2E" strokeWidth="1.5" />
        <motion.circle cx="200" cy="200" r="186" fill="none" stroke="#438BFF" strokeWidth="2" strokeLinecap="round"
          transform="rotate(-90 200 200)" style={{ filter: 'drop-shadow(0 0 5px rgba(67,139,255,.8))' }}
          initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.8 * k, delay: delay + 0.2, ease: 'easeInOut' }} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 * k, delay: delay + 1 * k }}>
          {ticks.map((i) => (
            <line key={i} x1="200" y1={i % 5 === 0 ? 32 : 38} x2="200" y2="46" transform={`rotate(${i * 6} 200 200)`}
              stroke={i === 0 ? '#C7A66B' : i % 5 === 0 ? '#F5F7FF' : '#8995AA'} strokeWidth={i === 0 ? 3 : i % 5 === 0 ? 2 : 1} strokeLinecap="round" opacity={i % 5 === 0 ? 0.9 : 0.5} />
          ))}
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 * k, delay: delay + 1.2 * k }}>
          <g className="hand" style={{ animationDuration: '1500s' }}><line x1="200" y1="200" x2="200" y2="112" stroke="#C7A66B" strokeWidth="5" strokeLinecap="round" /></g>
          <g className="hand" style={{ animationDuration: '120s' }}><line x1="200" y1="214" x2="200" y2="72" stroke="#F5F7FF" strokeWidth="3" strokeLinecap="round" /></g>
          <g className="hand" style={{ animationDuration: '20s' }}><line x1="200" y1="220" x2="200" y2="60" stroke="#438BFF" strokeWidth="1.5" strokeLinecap="round" /></g>
          <circle cx="200" cy="200" r="7" fill="#C7A66B" /><circle cx="200" cy="200" r="2.5" fill="#080E1B" />
        </motion.g>
        <AnimatePresence mode="wait">
          <motion.text key={n} x="200" y="288" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="46" fontWeight="700"
            fill={n === 25 ? '#C7A66B' : '#F5F7FF'}
            initial={{ opacity: 0, y: reduce ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduce ? 0 : -8 }} transition={{ duration: 0.5 }}>{n}</motion.text>
        </AnimatePresence>
        <text x="200" y="312" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" letterSpacing="3" fill="#8995AA">HOURS</text>
      </svg>
    </div>
  )
}
