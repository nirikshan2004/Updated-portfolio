import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Capabilities', href: '#skills' },
  { label: 'About', href: '#about' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <header className={`site-nav ${scrolled ? 'site-nav--scrolled' : ''}`} style={scrolled ? { background: 'rgba(239,246,255,.76)', borderColor: 'rgba(37,99,235,.16)', boxShadow: '0 8px 24px rgba(15,23,42,.05)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)' } : undefined}>
      <div className="nav-inner">
        <a className="wordmark" href="#top" aria-label="Nirikshan Shesam, back to top"><span>NIRIKSHAN</span><i>/</i><em>04</em></a>
        <nav className="nav-links" aria-label="Primary navigation">{navLinks.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
        <a className="nav-resume" href="/Nirikshan_Resume_FullStack_.pdf" target="_blank" rel="noopener noreferrer">Resume <ArrowUpRight size={15} /></a>
        <button className="menu-button" onClick={() => setMobileOpen(open => !open)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'}>{mobileOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      <AnimatePresence>{mobileOpen && <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
        {navLinks.map((link, index) => <motion.a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + index * 0.05 }}><span>0{index + 1}</span>{link.label}</motion.a>)}
        <a className="mobile-contact" href="#contact" onClick={() => setMobileOpen(false)}>Let&apos;s talk <ArrowUpRight size={17} /></a>
      </motion.nav>}</AnimatePresence>
    </header>
  )
}

export default Navbar
