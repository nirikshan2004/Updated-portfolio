import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { experience } from '../data'
import SectionHeading from './SectionHeading'

const Experience = () => (
  <section id="experience" className="experience-section">
    <SectionHeading index="02" label="EXPERIENCE" title="Work that ships," accent="not just studies." description="From product-facing engineering to technical mentorship, I enjoy taking ownership of work that needs clarity and momentum." />
    <div className="experience-list">
      {experience.map((item, index) => <motion.article key={item.company} className="experience-item" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: .55, delay: index * .1 }}>
        <div className="experience-period">{item.period}</div>
        <div className="experience-main"><div className="experience-role"><p>{item.company}</p><h3>{item.role}</h3><span><MapPin size={13} /> {item.location}</span></div><ul>{item.points.slice(0, 3).map(point => <li key={point}>{point}</li>)}</ul></div>
        <span className="experience-index">0{index + 1}<ArrowUpRight size={17} /></span>
      </motion.article>)}
    </div>
  </section>
)

export default Experience
