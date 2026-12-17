import { motion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import { projects } from '../data'
import fitaiPreview from '../assets/fitai.png'
import naniPreview from '../assets/nani.png'
import Tilt from './Tilt'

const meta = [
  { number: '01', label: 'AI fitness product', outcome: 'Personalized meal plans from the Gemini API, secure sign-in with Supabase, and a daily dashboard for workouts, calories, and progress.', kind: 'fit' },
  { number: '02', label: 'Computer vision system', outcome: 'Spots fire in a live camera feed and raises an alert. I compared four CNN architectures; the best reached 92% accuracy.', kind: 'fire' },
  { number: '03', label: 'Voice AI assistant', outcome: 'A Gemini-powered assistant you can talk or type to. It searches the web, checks the weather, shows photos, understands your images, and sets reminders.', kind: 'nani' },
]

const Preview = ({ kind }: { kind: string }) => (
  <div className={`project-preview project-preview--${kind}`} aria-hidden="true">
    {kind === 'fit' && <img className="project-preview-image" src={fitaiPreview} alt="" />}
    {kind === 'fire' && <><div className="camera-head"><span className="live-dot" /> LIVE CAMERA <small>CAM_07</small></div><div className="camera-view"><div className="fire-glow" /><div className="scan-lines" /><div className="detect-box"><span>FIRE</span><b>92.4%</b></div><div className="camera-cross" /></div><div className="camera-foot"><span>MODEL: EFFICIENTNET_B0</span><strong>ALERT STATUS: <i>MONITORING</i></strong></div></>}
    {kind === 'nani' && <img className="project-preview-image project-preview-image--nani" src={naniPreview} alt="" />}
  </div>
)

const Projects = () => (
  <section id="projects" className="work-section">
    <div className="work-heading"><div><p className="eyebrow">01 / SELECTED WORK</p><h2>Built for real<br /><em>problems.</em></h2></div><p>A focused selection of products and intelligent systems designed to be useful, reliable, and easy to use.</p></div>
    <div className="project-list">
      {projects.map((project, index) => {
        const details = meta[index]
        return <motion.article key={project.title} className={`project-case project-case--${details.kind}`} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65 }} >
          <div className="case-topline"><span>{details.number} — {details.label}</span><span>2025 / 2026</span></div>
          <Tilt className="preview-tilt" max={4}><Preview kind={details.kind} /></Tilt>
          <div className="case-details"><div><h3>{project.title}</h3><p>{details.outcome}</p></div><div className="case-side"><div className="tech-list">{project.tech.slice(0, 4).map(item => <span key={item}>{item}</span>)}</div><div className="case-links">{project.live !== '#' && <a href={project.live} target="_blank" rel="noopener noreferrer">View product <ArrowUpRight size={16} /></a>}<a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`}><Github size={17} /></a></div></div></div>
        </motion.article>
      })}
    </div>
  </section>
)

export default Projects
