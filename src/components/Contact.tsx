import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, MapPin, CheckCircle2, AlertCircle } from 'lucide-react'
import { personalInfo } from '../data'
import WaveButton from './WaveButton'

// Get a free access key at https://web3forms.com (enter your email, it's emailed to you).
// This key is safe to expose in frontend code — it only routes messages to your inbox.
const WEB3FORMS_ACCESS_KEY = '071ad910-f8d3-463e-8896-df265dc396a6'

const cardStyle = {
  background: 'rgba(239,246,255,.76)',
  border: '1px solid rgba(37,99,235,.16)',
  boxShadow: '0 12px 30px rgba(37,99,235,.09)',
  backdropFilter: 'blur(14px)',
  WebkitBackdropFilter: 'blur(14px)',
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.8rem 0.95rem',
  borderRadius: '0.85rem',
  background: 'rgba(255,255,255,.72)',
  border: '1px solid rgba(37,99,235,.18)',
  color: '#0f172a',
  fontSize: '0.875rem',
  outline: 'none',
  transition: 'border-color .2s, box-shadow .2s',
}

const contactItems = [
  { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: MapPin, label: 'Location', value: personalInfo.location, href: 'https://www.google.com/maps/search/?api=1&query=Hyderabad%2C+Telangana' },
]

const socialItems = [
  { icon: Github, label: 'GitHub', value: 'github.com/nirikshan2004', href: personalInfo.github },
  { icon: Linkedin, label: 'LinkedIn', value: 'Nirikshan Shesam', href: personalInfo.linkedin },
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
    whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
    className="rounded-2xl p-5 flex items-center gap-4 transition-all duration-300 group"
    style={cardStyle}
    onMouseEnter={e => {
      const el = e.currentTarget as HTMLElement
      el.style.borderColor = 'rgba(37,99,235,.35)'
      el.style.boxShadow = '0 20px 44px rgba(37,99,235,.16)'
    }}
    onMouseLeave={e => {
      const el = e.currentTarget as HTMLElement
      el.style.borderColor = 'rgba(37,99,235,.16)'
      el.style.boxShadow = '0 12px 30px rgba(37,99,235,.09)'
    }}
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
        className="text-sm font-medium truncate transition-colors duration-200 group-hover:text-blue-700"
        style={{ color: '#0f172a' }}
      >
        {value}
      </p>
    </div>
  </motion.a>
)

type Status = 'idle' | 'sending' | 'success' | 'error'

const Contact = () => {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    setErrorMsg('')

    const formData = new FormData(form)
    formData.append('access_key', WEB3FORMS_ACCESS_KEY)
    formData.append('subject', 'New message from your portfolio')
    formData.append('from_name', 'Portfolio Contact Form')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
        setErrorMsg(data.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setErrorMsg('Network error. Please try again or email me directly.')
    }
  }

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
            Get in Touch
          </h2>
          <p className="mt-4 text-base max-w-sm mx-auto" style={{ color: '#64748b' }}>
            Open to SDE-1 and full-stack roles. Let's build something great together.
          </p>
        </motion.div>

        {/* 2-col grid */}
        <div className="grid md:grid-cols-2 gap-4" style={{ maxWidth: '768px', margin: '0 auto' }}>

          {/* Left — contact */}
          <div className="space-y-3">
            {contactItems.map((item, i) => (
              <InfoCard key={item.label} {...item} delay={i * 0.08} fromLeft />
            ))}
          </div>

          {/* Right — socials */}
          <div className="space-y-3">
            {socialItems.map((item, i) => (
              <InfoCard key={item.label} {...item} delay={i * 0.08} />
            ))}
          </div>
        </div>

        {/* Message form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl p-6 sm:p-8 mt-4"
          style={{ ...cardStyle, maxWidth: '768px', margin: '1rem auto 0' }}
        >
          <p className="text-sm font-semibold mb-5" style={{ color: '#0f172a' }}>
            Or send me a message directly
          </p>

          {/* Honeypot spam trap — hidden from real users */}
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} />

          <div className="grid sm:grid-cols-2 gap-3 mb-3">
            <div>
              <label htmlFor="name" className="block text-[11px] uppercase tracking-widest font-medium mb-1.5" style={{ color: '#64748b' }}>
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                disabled={status === 'sending'}
                placeholder="Your name"
                style={inputStyle}
                onFocus={e => { e.currentTarget.style.borderColor = 'rgba(37,99,235,.55)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(37,99,235,.12)' }}
                onBlur={e => { e.currentTarget.style.borderColor = 'rgba(37,99,235,.18)'; e.currentTarget.style.boxShadow = 'none' }}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-[11px] uppercase tracking-widest font-medium mb-1.5" style={{ color: '#64748b' }}>
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                disabled={status === 'sending'}
                placeholder="you@example.com"
                style={inputStyle}
                onFocus={e => { e.currentTarget.style.borderColor = 'rgba(37,99,235,.55)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(37,99,235,.12)' }}
                onBlur={e => { e.currentTarget.style.borderColor = 'rgba(37,99,235,.18)'; e.currentTarget.style.boxShadow = 'none' }}
              />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="message" className="block text-[11px] uppercase tracking-widest font-medium mb-1.5" style={{ color: '#64748b' }}>
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              disabled={status === 'sending'}
              rows={4}
              placeholder="Tell me about the role or project…"
              style={{ ...inputStyle, resize: 'vertical' }}
              onFocus={e => { e.currentTarget.style.borderColor = 'rgba(37,99,235,.55)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(37,99,235,.12)' }}
              onBlur={e => { e.currentTarget.style.borderColor = 'rgba(37,99,235,.18)'; e.currentTarget.style.boxShadow = 'none' }}
            />
          </div>

          <WaveButton
            type="submit"
            fullWidth
            disabled={status === 'sending'}
            label={status === 'sending' ? 'Sending…' : 'Send Message'}
            reflect={false}
          />

          <div role="status" aria-live="polite">
            {status === 'success' && (
              <p className="flex items-center gap-2 mt-4 text-sm font-medium" style={{ color: '#16a34a' }}>
                <CheckCircle2 size={16} />
                Thanks! Your message was sent. I'll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="flex items-center gap-2 mt-4 text-sm font-medium" style={{ color: '#dc2626' }}>
                <AlertCircle size={16} />
                {errorMsg}
              </p>
            )}
          </div>
        </motion.form>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-20"
        >
          <div style={{ height: '1px', width: '100%', maxWidth: '680px', margin: '0 auto 3.25rem', background: 'linear-gradient(90deg, transparent, rgba(37,99,235,.28), transparent)' }} />
          <p className="text-sm" style={{ color: 'var(--muted)' }}>
            Designed and built by{' '}
            <span style={{ color: 'var(--violet-soft)' }}>Nirikshan Shesam</span>{' '}
            · 2026
          </p>
        </motion.div>

      </div>
    </section>
  )
}

export default Contact
