import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { personalInfo } from '../data'
import WaveButton from './WaveButton'

const principles = [
  ['01', 'Clarity first', 'The best products make difficult things feel obvious.'],
  ['02', 'Useful by design', 'Every interaction should earn its place.'],
  ['03', 'Built to last', 'Clean foundations make product momentum possible.'],
]

const About = () => (
  <section id="about" className="about-section">
    <div className="about-copy"><SectionHeading index="04" label="ABOUT" title="Building with curiosity," accent="clarity, and care." /><motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55 }}><p>I&apos;m a B.Tech CSE (AI &amp; ML) graduate and a Trainee Software Engineer at Metaglobe Technologies, where I&apos;ve shipped 10+ production modules for a live, multilingual platform. I build web products that balance solid engineering with a considered user experience.</p><p>My sweet spot is taking an unclear problem—from an admin workflow to an AI-assisted experience—and turning it into something production-ready, intuitive, and useful.</p><div style={{ marginTop: '2rem' }}><WaveButton label="Start a Conversation" href={`mailto:${personalInfo.email}`} size="sm" reflect={false} /></div></motion.div></div>
    <div className="principles">{principles.map(([number, title, description], index) => <motion.article key={number} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .45, delay: index * .1 }}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div></motion.article>)}</div>
  </section>
)

export default About
