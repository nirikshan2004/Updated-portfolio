import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import WaveButton from './WaveButton'

const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Capabilities', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  // Scroll-spy: highlight the nav link for the section currently in view.
  useEffect(() => {
    const sections = navLinks
      .map(link => document.getElementById(link.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.25, 0.5, 1] },
    )

    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className={`site-nav ${scrolled ? 'site-nav--scrolled' : ''}`} style={scrolled ? { background: 'rgba(239,246,255,.76)', borderColor: 'rgba(37,99,235,.16)', boxShadow: '0 8px 24px rgba(15,23,42,.05)', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)' } : undefined}>
      <div className="nav-inner">
        <a className="wordmark" href="#top" aria-label="Nirikshan Shesam, back to top"><span>NIRIKSHAN</span><i>/</i><em>04</em></a>
        <nav className="nav-links" aria-label="Primary navigation">{navLinks.map(link => {
          const isActive = active === link.href
          return (
            <a key={link.href} href={link.href} className={isActive ? 'is-active' : undefined} aria-current={isActive ? 'page' : undefined}>
              {isActive && <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="nav-link__label">{link.label}</span>
            </a>
          )
        })}</nav>
        <span className="nav-cta"><WaveButton label="Resume" href="/Nirikshan_Resume_SDE_Final.pdf" target="_blank" size="sm" reflect={false} /></span>
        <button className="menu-button" onClick={() => setMobileOpen(open => !open)} aria-label={mobileOpen ? 'Close menu' : 'Open menu'}>{mobileOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      <AnimatePresence>{mobileOpen && <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
        {navLinks.map((link, index) => <motion.a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + index * 0.05 }}><span>0{index + 1}</span>{link.label}</motion.a>)}
        <div style={{ marginTop: 'auto' }}><WaveButton label="Let's Talk" href="#contact" fullWidth reflect={false} onClick={() => setMobileOpen(false)} /></div>
      </motion.nav>}</AnimatePresence>
    </header>
  )
}

export default Navbar
