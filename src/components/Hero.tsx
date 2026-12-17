import { motion } from 'framer-motion'
import { Github, Linkedin } from 'lucide-react'
import { personalInfo } from '../data'
import profilePhoto from '../assets/mypic.jpeg'
import WaveButton from './WaveButton'
import Tilt from './Tilt'

const reveal = (delay: number) => ({ initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const } })

const Hero = () => (
  <section className="hero" id="top">
    <div className="hero-floor" aria-hidden="true"><div className="hero-grid" /></div><div className="hero-orb hero-orb--one" aria-hidden="true" /><div className="hero-orb hero-orb--two" aria-hidden="true" />
    <div className="hero-inner">
      <div className="hero-copy">
        <motion.div {...reveal(0.08)} className="availability"><span /> Available for SDE-1 &amp; full-stack roles</motion.div>
        <motion.p {...reveal(0.16)} className="hero-kicker">FULL-STACK DEVELOPER <b>·</b> AI ENGINEER</motion.p>
        <motion.h1 {...reveal(0.24)}>I build <em>reliable</em><br />digital products<br />where web and AI meet.</motion.h1>
        <motion.p {...reveal(0.35)} className="hero-intro">I&apos;m <strong>Nirikshan Shesam</strong>, a developer shipping production web apps and practical AI systems that real users rely on.</motion.p>
        <motion.div {...reveal(0.45)} className="hero-actions"><WaveButton label="Selected Work" href="#projects" reflect={false} /><WaveButton label="Let's Work Together" href="#contact" reflect={false} /></motion.div>
      </div>
      <motion.div className="hero-system" initial={{ opacity: 0, scale: 0.94, rotateY: -14 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }} transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}>
        <Tilt className="hero-tilt" max={9}>
          <div className="hero-plate" aria-hidden="true" />
          <figure className="hero-photo">
            <img src={profilePhoto} alt="Nirikshan Shesam" />
            <figcaption><span>FULL-STACK + AI</span><span className="hero-photo__status">● AVAILABLE</span></figcaption>
          </figure>
          <div className="system-tag system-tag--top" aria-hidden="true"><i /> BUILDING<br /><strong>WEB + AI</strong></div>
          <div className="system-tag system-tag--bottom" aria-hidden="true">BASED IN<br /><strong>HYDERABAD</strong></div>
        </Tilt>
      </motion.div>
    </div>
    <motion.div {...reveal(0.6)} className="hero-bottom"><div className="hero-socials"><span>CONNECT</span><a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17} /></a><a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a></div><a className="scroll-cue" href="#projects">SCROLL TO EXPLORE <span>↓</span></a></motion.div>
  </section>
)

export default Hero
