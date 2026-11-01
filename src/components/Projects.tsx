import { motion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import { projects } from '../data'
import fitaiPreview from '../assets/fitai.png'

const meta = [
  { number: '01', label: 'AI fitness product', outcome: 'Personalized meal planning, training insights, and a focused daily dashboard.', kind: 'fit' },
  { number: '02', label: 'Computer vision system', outcome: 'Real-time detection with live camera analysis and alert-ready monitoring.', kind: 'fire' },
  { number: '03', label: 'Multimodal AI assistant', outcome: 'A single assistant experience for voice, text, and image-based interaction.', kind: 'jax' },
]

const Preview = ({ kind }: { kind: string }) => (
  <div className={`project-preview project-preview--${kind}`} aria-hidden="true">
    {kind === 'fit' && <img className="project-preview-image" src={fitaiPreview} alt="" />}
    {kind === 'fire' && <><div className="camera-head"><span className="live-dot" /> LIVE CAMERA <small>CAM_07</small></div><div className="camera-view"><div className="fire-glow" /><div className="scan-lines" /><div className="detect-box"><span>FIRE</span><b>92.4%</b></div><div className="camera-cross" /></div><div className="camera-foot"><span>MODEL: EFFICIENTNET_B0</span><strong>ALERT STATUS: <i>MONITORING</i></strong></div></>}
    {kind === 'jax' && <><div className="jax-head"><span>JAX<span>.</span></span><small>ASSISTANT / ONLINE</small></div><div className="jax-chat"><div className="chat-bubble">How can I help you build today?</div><div className="chat-bubble chat-bubble--user">Analyze this interface.</div><div className="jax-thinking"><i /><i /><i /> Thinking across text, voice &amp; vision</div></div><div className="jax-input">Ask Jax anything <b>↑</b></div></>}
  </div>
)

const Projects = () => (
  <section id="projects" className="work-section">
    <div className="work-heading"><div><p className="eyebrow">01 / SELECTED WORK</p><h2>Built for real<br /><em>problems.</em></h2></div><p>A focused selection of products and intelligent systems designed to be useful, reliable, and easy to use.</p></div>
    <div className="project-list">
      {projects.map((project, index) => {
        const details = meta[index]
        return <motion.article key={project.title} className={`project-case project-case--${details.kind}`} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65 }} whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300, damping: 20 } }}>
          <div className="case-topline"><span>{details.number} — {details.label}</span><span>2025 / 2026</span></div>
          <Preview kind={details.kind} />
          <div className="case-details"><div><h3>{project.title}</h3><p>{details.outcome}</p></div><div className="case-side"><div className="tech-list">{project.tech.slice(0, 4).map(item => <span key={item}>{item}</span>)}</div><div className="case-links">{project.live !== '#' && <a href={project.live} target="_blank" rel="noopener noreferrer">View product <ArrowUpRight size={16} /></a>}<a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`}><Github size={17} /></a></div></div></div>
        </motion.article>
      })}
    </div>
  </section>
)

export default Projects
