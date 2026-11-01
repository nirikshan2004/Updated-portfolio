import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

const proof = [
  { value: '600+', label: 'DSA problems solved' },
  { value: '03', label: 'Shipped projects' },
  { value: '04', label: 'AI / ML systems built' },
  { value: '30+', label: 'Students mentored' },
]

const parse = (value: string) => {
  const match = value.match(/^(\D*)(\d+)(\D*)$/)
  if (!match) return { prefix: '', target: 0, suffix: value, pad: 0 }
  const [, prefix, digits, suffix] = match
  const pad = digits.length > 1 && digits[0] === '0' ? digits.length : 0
  return { prefix, target: parseInt(digits, 10), suffix, pad }
}

const CountUp = ({ value, start }: { value: string; start: boolean }) => {
  const reduce = useReducedMotion()
  const { prefix, target, suffix, pad } = parse(value)
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!start || reduce) return
    let raf = 0
    const duration = 1100
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(eased * target))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start, reduce, target])

  const shown = reduce || !start ? target : n
  return <>{prefix}{String(shown).padStart(pad, '0')}{suffix}</>
}

const ProofStrip = () => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <section className="proof-section" aria-label="Career highlights"><div className="proof-strip" ref={ref}>
      {proof.map((item, index) => <motion.div key={item.label} className="proof-item" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: index * 0.08, duration: 0.5 }}><strong><CountUp value={item.value} start={inView} /></strong><span>{item.label}</span></motion.div>)}
    </div></section>
  )
}

export default ProofStrip
