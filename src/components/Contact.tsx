import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, MapPin, ExternalLink } from 'lucide-react'
import { personalInfo } from '../data'

const cardStyle = {
  background: 'rgba(239,246,255,.76)',
  border: '1px solid rgba(37,99,235,.16)',
  boxShadow: '0 12px 30px rgba(37,99,235,.09)',
  backdropFilter: 'blur(14px)',
  WebkitBackdropFilter: 'blur(14px)',
}

const contactItems = [
  { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: MapPin, label: 'Location', value: personalInfo.location, href: '#' },
]

const socialItems = [
  { icon: Github, label: 'GitHub', value: 'github.com/nirikshan2004', href: personalInfo.github },
  { icon: Linkedin, label: 'LinkedIn', value: 'Nirikshan Shesam', href: personalInfo.linkedin },
  { icon: ExternalLink, label: 'Portfolio', value: 'nirikshan-portfolio.vercel.app', href: personalInfo.portfolio },
]

const InfoCard = ({
  icon: Icon,
  label,
  value,
  href,
  delay,
  fromLeft,
}: {
  icon: React.ElementType
  label: string
  value: string
  href: string
  delay: number
  fromLeft?: boolean
}) => (
  <motion.a
    href={href}
    target={href.startsWith('http') ? '_blank' : undefined}
    rel="noopener noreferrer"
    initial={{ opacity: 0, x: fromLeft ? -20 : 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ y: -3 }}
    className="rounded-2xl p-5 flex items-center gap-4 transition-all duration-300 group"
    style={cardStyle}
    onMouseEnter={e =>
      ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(37,99,235,.35)')
    }
    onMouseLeave={e =>
      ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(37,99,235,.16)')
    }
  >
    <div
      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
      style={{ background: 'rgba(37,99,235,.10)' }}
    >
      <Icon size={17} style={{ color: '#2563eb' }} />
    </div>
    <div className="min-w-0">
      <p
        className="text-[10px] uppercase tracking-widest font-medium mb-0.5"
        style={{ color: '#64748b' }}
      >
        {label}
      </p>
      <p
        className="text-sm font-medium truncate transition-colors duration-200 group-hover:text-purple-300"
        style={{ color: '#0f172a' }}
      >
        {value}
      </p>
    </div>
  </motion.a>
)

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 w-full" style={{ background: 'radial-gradient(circle at 15% 20%, rgba(191,219,254,.55), transparent 34%), radial-gradient(circle at 85% 75%, rgba(219,234,254,.78), transparent 38%), #f1f5f9', borderTop: '1px solid rgba(37,99,235,.10)', borderBottom: '1px solid rgba(37,99,235,.10)' }}>
      <div style={{ maxWidth: '1024px', margin: '0 auto' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#2563eb', marginBottom: '12px' }}>
            Let's talk
          </p>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 700, color: '#0f172a', letterSpacing: '-0.02em' }}>
            Get In Touch
          </h2>
          <p className="mt-4 text-base max-w-sm mx-auto" style={{ color: '#64748b' }}>
            Open to SDE-1 and Full Stack opportunities. Let's build something great.
          </p>
        </motion.div>

        {/* 2-col grid */}
        <div className="grid md:grid-cols-2 gap-4" style={{ maxWidth: '768px', margin: '0 auto' }}>

          {/* Left Ã¢â‚¬â€ contact */}
          <div className="space-y-3">
            {contactItems.map((item, i) => (
              <InfoCard key={item.label} {...item} delay={i * 0.08} fromLeft />
            ))}
          </div>

          {/* Right Ã¢â‚¬â€ socials + CTA */}
          <div className="space-y-3">
            {socialItems.map((item, i) => (
              <InfoCard key={item.label} {...item} delay={i * 0.08} />
            ))}

            <motion.a
              href={`mailto:${personalInfo.email}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl font-semibold text-sm text-white transition-all duration-200"
              style={{
                background: 'rgba(37,99,235,.94)',
                boxShadow: '0 10px 24px rgba(37,99,235,.18)',
                border: '1px solid rgba(255,255,255,.45)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <Mail size={16} />
              Send me an Email
            </motion.a>
          </div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-20"
        >
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Designed & Built by{' '}
            <span style={{ color: 'var(--accent-light)' }}>Nirikshan Shesam</span>{' '}
            Ã‚Â· 2026
          </p>
        </motion.div>

      </div>
    </section>
  )
}

export default Contact
