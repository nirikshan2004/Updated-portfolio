import { useEffect, useState, type FormEvent } from 'react'
import { startDrive } from './drive/engine'
import { experience, personalInfo, projects } from './data'
import me from './assets/drive/me.jpg'
import meSuit from './assets/drive/me-suit.jpg'
import fitai from './assets/drive/fitai.jpg'
import nani from './assets/drive/nani.jpg'
import fitaiPhone from './assets/drive/fitai-phone.jpg'
import naniPhone from './assets/drive/nani-phone.jpg'

const WEB3FORMS_ACCESS_KEY = '071ad910-f8d3-463e-8896-df265dc396a6'

// What each pit stop shows. Names, tech and links come from src/data.
const pitInfo: Record<string, { name: string; what: string; text: string; shot?: string; phone?: string }> = {
  FitAI: { name: 'FitAI', what: 'AI fitness product', text: 'Personalized meal plans from the Gemini API, secure sign-in with Supabase, and a daily dashboard for workouts, calories, and progress.', shot: fitai, phone: fitaiPhone },
  'Fire Detection System': { name: 'Fire Detection', what: 'Computer vision system', text: 'Spots fire in a live camera feed and raises an alert. I compared four CNN architectures; the best reached 92% accuracy.' },
  Nani: { name: 'Nani', what: 'Voice AI assistant', text: 'A Gemini-powered assistant you can talk or type to. It searches the web, checks the weather, shows photos, understands your images, and sets reminders.', shot: nani, phone: naniPhone },
}
const order = ['FitAI', 'Fire Detection System', 'Nani']

function FirePreview() {
  return (
    <div className="fire">
      <div className="cam-h"><span className="live" /> LIVE CAMERA <small>CAM_07</small></div>
      <div className="cam"><div className="glo" /><div className="lines" /><div className="box"><span>FIRE</span><b>92.4%</b></div></div>
      <div className="cam-f"><span>MODEL: EFFICIENTNET_B0</span><span>ALERT STATUS: <i>MONITORING</i></span></div>
    </div>
  )
}

type Status = 'idle' | 'sending' | 'success' | 'error'

export default function DriveApp() {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => startDrive(), [])

  useEffect(() => {
    let saved: string | null = null
    try { saved = localStorage.getItem('drive-theme') } catch { /* storage may be blocked */ }
    if (saved === 'night') document.documentElement.classList.add('night')
  }, [])

  const toggleTheme = () => {
    const night = document.documentElement.classList.toggle('night')
    try { localStorage.setItem('drive-theme', night ? 'night' : 'day') } catch { /* ignore */ }
  }

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending'); setErrorMsg('')
    const data = new FormData(form)
    data.append('access_key', WEB3FORMS_ACCESS_KEY)
    data.append('subject', 'New message from your portfolio')
    data.append('from_name', 'Portfolio Contact Form')
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      const json = await res.json()
      if (json.success) { setStatus('success'); form.reset() }
      else { setStatus('error'); setErrorMsg(json.message || 'Something went wrong. Please try again.') }
    } catch {
      setStatus('error'); setErrorMsg(`Network error. Please try again or email ${personalInfo.email}.`)
    }
  }

  const work = order.map(t => ({ p: projects.find(x => x.title === t)!, m: pitInfo[t] })).filter(x => x.p)

  return (
    <>
      <header id="hdr"><div className="wrap nav">
        <a className="mark" href="#home"><i>●</i> NIRIKSHAN <em>/ dev</em></a>
        <nav className="links" aria-label="Sections"><a href="#home" className="on">Home</a><a href="#compile">Build</a><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav>
        <button className="theme" onClick={toggleTheme} aria-label="Switch night drive on or off">
          <svg className="moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
          <svg className="sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
        </button>
        <a className="resume" href="/Nirikshan_Resume_SDE_Final.pdf" target="_blank" rel="noopener noreferrer">Resume</a>
      </div></header>

      <svg id="road" aria-hidden="true" />
      <div id="marks" aria-hidden="true" />
      <button id="car" aria-label="Drive to the next section" />
      <div className="tip" id="tip" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="#93c5fd"><path d="M4 2l16 9-7 2-3 7z" /></svg>Click the car to jump to the next stop</div>

      <main>
        <section id="home" data-stop="Write">
          <div className="floor" />
          <div className="wrap cols">
            <div>
              <span className="avail"><i />Available for SDE-1 &amp; full-stack roles</span>
              <h1>I build reliable digital products where web and AI meet.</h1>
              <p className="muted">I'm <strong>{personalInfo.name}</strong>, a developer shipping production web apps and practical AI systems that real users rely on.</p>
              <div className="acts"><a className="btn p" href="#work">See my work</a><a className="btn" href="#contact">Let's work together</a></div>
            </div>
            <div className="gutter" />
            <div className="stage">
              <figure className="hphoto"><img src={me} alt={personalInfo.name} /><figcaption><span>Full-stack + AI</span><span className="ok">● Available</span></figcaption></figure>
              <div className="slab" id="heroSlab">
                <div className="glow" />
                <div className="layer l0" /><div className="layer l1" style={{ transform: 'translateZ(10px)' }} /><div className="layer l2" style={{ transform: 'translateZ(20px)' }} /><div className="layer l3" style={{ transform: 'translateZ(30px)' }} />
                <div className="layer ltop" style={{ transform: 'translateZ(40px)' }}>
                  <span className="k">export function</span> <span className="t">FitAI</span>() {'{'}<br />
                  &nbsp;&nbsp;<span className="k">const</span> plan = <span className="k">useMealPlan</span>(<span className="s">'gemini'</span>)<br />
                  &nbsp;&nbsp;<span className="k">const</span> user = <span className="k">useSupabase</span>()<br />
                  &nbsp;&nbsp;<span className="c">// ship it</span><br />
                  &nbsp;&nbsp;<span className="k">return</span> &lt;<span className="t">Dashboard</span> plan={'{'}plan{'}'} /&gt;<br />
                  {'}'}<br />
                  <span className="k">export const</span> <span className="t">Nani</span> = voice(<span className="s">'gemini'</span>)
                </div>
              </div>
              <div className="chip" style={{ left: 0, top: 90 }}><i />Based in<strong>Hyderabad</strong></div>
              <div className="chip cue">main.tsx<strong>Scroll to compile ↓</strong></div>
            </div>
          </div>
        </section>

        <section id="compile" data-stop="Compile">
          <div className="sticky"><div className="floor" />
            <div className="wrap cols">
              <div>
                <p className="kicker">Building…</p>
                <h2>Code in, product out.</h2>
                <div className="cstage">
                  <div className="slab">
                    <div className="glow" style={{ opacity: 0.6 }} />
                    <div className="layer l0" /><div className="layer l2" id="cl1" /><div className="layer l3" id="cl2" style={{ opacity: 0.9 }} />
                    <div className="layer ltop" id="cl3">
                      <span className="k">import</span> {'{'} createRoot {'}'} <span className="k">from</span> <span className="s">'react-dom'</span><br />
                      <span className="k">const</span> app = build(<span className="s">'./src'</span>)<br />
                      <span className="c">// bundling modules…</span><br />
                      app.<span className="k">deploy</span>(<span className="s">'vercel'</span>)
                    </div>
                  </div>
                  <div className="labels" id="labels"><span>Components</span><span>Styles</span><span>API + Gemini</span><span>Supabase</span></div>
                </div>
              </div>
              <div className="gutter" />
              <div>
                <div className="laptop wire" style={{ perspective: 1400 }}>
                  <div className="lid" style={{ transform: 'rotateY(-12deg) rotateX(6deg)' }}><div className="scr">
                    <div className="ghostui"><div className="dots"><i /><i /><i /><span>localhost:5173</span></div><div className="gl" style={{ width: '46%' }} /><div className="gl" style={{ width: '72%' }} /><div className="gl" style={{ width: '58%' }} /><div className="gl" style={{ width: '30%' }} /><div className="cur">&gt; waiting for code<b /></div></div>
                    <div className="fill" id="fill" />
                  </div></div>
                  <div className="deck" />
                </div>
                <div className="build"><span>Building <b id="pct">0%</b></span><div className="bar"><i id="barI" /></div></div>
              </div>
            </div>
            <div className="flying" id="flying" />
          </div>
        </section>

        <section id="work" data-stop="Ship">
          <div className="wrap whead"><p className="kicker">Selected work</p><h2>Three pit stops.</h2></div>
          <div id="pits">
            {work.map(({ p, m }, i) => (
              <div className="pit" key={p.title}><div className="wrap cols">
                <div className="dev"><div className="devbox">
                  <div className="laptop"><div className="lid"><div className="scr">{m.shot ? <img src={m.shot} alt={`${m.name} screen`} /> : <FirePreview />}</div></div><div className="deck" /></div>
                  {m.phone && <div className="phone"><img src={m.phone} alt={`${m.name} on a phone`} /></div>}
                </div></div>
                <div className="gutter" />
                <div className="info">
                  <span className="num"><b>P</b>Pit stop {i + 1} of {work.length}</span>
                  <h3>{m.name}</h3>
                  <div className="what">{m.what}</div>
                  <p>{m.text}</p>
                  <div className="tags">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
                  <div className="go">
                    {p.live && p.live !== '#' ? <a href={p.live} target="_blank" rel="noopener noreferrer">Open live app</a> : <span className="na">Demo on request</span>}
                    <a href={p.github} target="_blank" rel="noopener noreferrer">View code</a>
                  </div>
                </div>
              </div></div>
            ))}
          </div>
        </section>

        <section id="experience" data-stop="Experience">
          <div className="wrap cols">
            <div><p className="kicker">Experience</p><h2>Where I've worked.</h2></div>
            <div className="gutter" />
            <div className="jobs">
              {experience.map(j => (
                <article className="job" key={j.company}>
                  <small>{j.period}</small>
                  <h3>{j.role}</h3>
                  <div className="co">{j.company}, {j.location}</div>
                  <ul>{j.points.map(pt => <li key={pt}>{pt}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" data-stop="Finish">
          <div className="floor" />
          <div className="wrap cols">
            <div>
              <h2>Let's build together.</h2>
              <p className="lead">Have a role or a project in mind? Send me a message and I'll get back to you.</p>
              <form onSubmit={send}>
                <div className="row">
                  <label>Name<input id="f-name" name="name" required placeholder="Your name" autoComplete="name" /></label>
                  <label>Email<input id="f-email" name="email" type="email" required placeholder="you@company.com" autoComplete="email" /></label>
                </div>
                <label>Message<textarea id="f-msg" name="message" required placeholder="Tell me about the role or project" /></label>
                <button className="btn p" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
                {status === 'success' && <p className="sent" role="status">Message sent. I'll get back to you soon.</p>}
                {status === 'error' && <p className="sent err" role="alert">{errorMsg}</p>}
              </form>
            </div>
            <div className="gutter" id="finishGutter" />
            <figure className="driver">
              <img src={meSuit} alt={personalInfo.name} />
              <figcaption><b>{personalInfo.name}</b><span>Full-stack + AI developer, Hyderabad</span></figcaption>
              <div className="dl">
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              </div>
            </figure>
          </div>
        </section>
      </main>
      <footer><div className="wrap">© 2026 {personalInfo.name}. Built with React and TypeScript.</div></footer>
    </>
  )
}
