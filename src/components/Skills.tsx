import { motion } from 'framer-motion'
import { Braces, Database, Sparkles, Code2, Layout, Server, Wrench, Palette } from 'lucide-react'
import type { ElementType } from 'react'
import SectionHeading from './SectionHeading'
import { skills } from '../data'

const capabilities = [
  { icon: Braces, number: '01', title: 'Product interfaces', copy: 'Responsive, component-driven interfaces that turn complex, data-heavy workflows into something simple to use.', tools: 'React · TypeScript · Tailwind · Framer Motion' },
  { icon: Database, number: '02', title: 'Application systems', copy: 'Structured APIs, authentication, data models, and dependable foundations behind the interface.', tools: 'Node.js · Express · Flask · JWT · MongoDB · Supabase' },
  { icon: Sparkles, number: '03', title: 'Intelligent features', copy: 'AI integrations that solve a product problem—not AI added just for the headline.', tools: 'Gemini · OpenAI · TensorFlow · NLP · Computer Vision' },
]

const categoryIcons: Record<string, ElementType> = {
  Languages: Code2,
  Frontend: Layout,
  'Backend & Database': Server,
  'AI / ML': Sparkles,
  Tools: Wrench,
  'Concepts & Creative': Palette,
}

const Skills = () => (
  <section id="skills" className="capabilities-section">
    <SectionHeading index="03" label="CAPABILITIES" title="A full-stack mindset" accent="with an AI edge." description="I work across the product surface and the systems behind it, choosing the right tool for the problem at hand." align="center" />
    <div className="capability-grid">{capabilities.map((item, index) => { const Icon = item.icon; return <motion.article key={item.title} className="capability-card" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .5, delay: index * .1 }} whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300, damping: 20 } }}><div className="capability-top"><span>{item.number}</span><Icon size={21} /></div><h3>{item.title}</h3><p>{item.copy}</p><footer>{item.tools}</footer></motion.article> })}</div>

    <div className="tech-stack">
      <p className="tech-stack__eyebrow">THE TOOLKIT</p>
      <div className="tech-stack__grid">
        {Object.entries(skills).map(([category, items], index) => {
          const Icon = categoryIcons[category] ?? Braces
          return (
            <motion.div
              key={category}
              className="tech-group"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: .45, delay: index * .07 }}
              whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
            >
              <h4><Icon size={15} /> {category} <span className="tech-group__count">{items.length}</span></h4>
              <ul>{items.map(tech => <li key={tech}>{tech}</li>)}</ul>
            </motion.div>
          )
        })}
      </div>
    </div>
  </section>
)

export default Skills
