import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from 'lucide-react'
import { personalInfo } from '../data'
import profilePhoto from '../assets/mypic.jpeg'

const reveal = (delay: number) => ({ initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const } })

const Hero = () => (
  <section className="hero" id="top">
    <div className="hero-grid" aria-hidden="true" /><div className="hero-orb hero-orb--one" aria-hidden="true" /><div className="hero-orb hero-orb--two" aria-hidden="true" />
    <div className="hero-inner">
      <div className="hero-copy">
        <motion.div {...reveal(0.08)} className="availability"><span /> Available for SDE-1 &amp; full-stack roles</motion.div>
        <motion.p {...reveal(0.16)} className="hero-kicker">FULL-STACK DEVELOPER <b>Ã‚Â·</b> AI ENGINEER</motion.p>
        <motion.h1 {...reveal(0.24)}>I build <em>reliable</em><br />digital products<br />where web and AI meet.</motion.h1>
        <motion.p {...reveal(0.35)} className="hero-intro">I&apos;m <strong>Nirikshan Shesam</strong>, a developer creating thoughtful web applications and practical AI-powered systems.</motion.p>
        <motion.div {...reveal(0.45)} className="hero-actions"><a className="button button--primary" href="#projects">Selected work <ArrowUpRight size={17} /></a><a className="button button--secondary" href="#contact">Let&apos;s work together <ArrowDownRight size={17} /></a></motion.div>
      </div>
      <motion.div className="hero-system" initial={{ opacity: 0, scale: 0.94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }} aria-label="Portrait of Nirikshan Shesam">
        <div className="system-frame"><div className="system-topline"><span>NS/CORE</span><span>LIVE_2026</span></div><div className="system-center"><span className="system-mark">N</span><div className="system-scan" /></div><div className="system-data"><span>PRODUCT SYSTEMS</span><span>01Ã¢â‚¬â€03</span></div></div>
        <div className="system-tag system-tag--top"><i /> BUILDING<br /><strong>WEB + AI</strong></div><div className="system-tag system-tag--bottom">BUILDING<br /><strong>PRODUCTS</strong></div>
        <div style={{ position: 'absolute', zIndex: 10, inset: '-7%', overflow: 'hidden', background: '#fff', border: '1px solid rgba(15,23,42,.14)', boxShadow: '16px 20px 0 rgba(37,99,235,.10)' }}>
          <img src={profilePhoto} alt="Nirikshan Shesam" style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: 'center 32%' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 55%, rgba(15,23,42,.72))' }} />
          <div style={{ position: 'absolute', zIndex: 1, left: '1rem', right: '1rem', bottom: '.9rem', display: 'flex', justifyContent: 'space-between', alignItems: 'end', color: '#fff', fontFamily: 'var(--mono)', fontSize: '.58rem', letterSpacing: '.08em' }}><span>FULL-STACK + AI</span><span style={{ color: '#bbf7d0' }}>Ã¢â€”Â AVAILABLE</span></div>
        </div>
      </motion.div>
    </div>
    <motion.div {...reveal(0.6)} className="hero-bottom"><div className="hero-socials"><span>CONNECT</span><a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17} /></a><a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a></div><a className="scroll-cue" href="#projects">SCROLL TO EXPLORE <span>Ã¢â€ â€œ</span></a></motion.div>
  </section>
)

export default Hero
