import { motion } from 'framer-motion'

const proof = [
  { value: '600+', label: 'DSA problems solved' },
  { value: '03', label: 'Shipped projects' },
  { value: '04', label: 'AI / ML systems built' },
  { value: '30+', label: 'Developers mentored' },
]

const ProofStrip = () => (
  <section className="proof-section" aria-label="Career highlights"><div className="proof-strip">
    {proof.map((item, index) => <motion.div key={item.label} className="proof-item" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: index * 0.08, duration: 0.5 }}><strong>{item.value}</strong><span>{item.label}</span></motion.div>)}
  </div></section>
)

export default ProofStrip
