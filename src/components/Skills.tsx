import { motion } from 'framer-motion'
import { Braces, Database, Sparkles } from 'lucide-react'
import SectionHeading from './SectionHeading'

const capabilities = [
  { icon: Braces, number: '01', title: 'Product interfaces', copy: 'Fast, responsive interfaces that make complex workflows feel simple and considered.', tools: 'React · TypeScript · Tailwind · Framer Motion' },
  { icon: Database, number: '02', title: 'Application systems', copy: 'Structured APIs, authentication, data models, and dependable foundations behind the interface.', tools: 'Node.js · Express · Flask · JWT · MongoDB · Supabase' },
  { icon: Sparkles, number: '03', title: 'Intelligent features', copy: 'AI integrations that solve a product problem—not AI added just for the headline.', tools: 'Gemini · OpenAI · TensorFlow · NLP · Computer Vision' },
]

const Skills = () => (
  <section id="skills" className="capabilities-section">
    <SectionHeading index="03" label="CAPABILITIES" title="A full-stack mindset" accent="with an AI edge." description="I work across the product surface and the systems behind it—choosing the right tool for the problem at hand." align="center" />
    <div className="capability-grid">{capabilities.map((item, index) => { const Icon = item.icon; return <motion.article key={item.title} className="capability-card" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .5, delay: index * .1 }} whileHover={{ y: -6 }}><div className="capability-top"><span>{item.number}</span><Icon size={21} /></div><h3>{item.title}</h3><p>{item.copy}</p><footer>{item.tools}</footer></motion.article> })}</div>
  </section>
)

export default Skills
