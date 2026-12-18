// The road, the car and the scroll effects.
// This runs once after the page is on screen and returns a function that undoes everything.

const CAR = `<svg width="34" height="70" viewBox="0 0 34 70"><ellipse cx="17" cy="37" rx="16" ry="33" fill="rgba(15,23,42,.22)"/><rect x="1" y="12" width="5" height="11" rx="2" fill="#0f172a"/><rect x="28" y="12" width="5" height="11" rx="2" fill="#0f172a"/><rect x="1" y="47" width="5" height="12" rx="2" fill="#0f172a"/><rect x="28" y="47" width="5" height="12" rx="2" fill="#0f172a"/><path d="M17 1 C 27 1, 30 8, 30 16 L 31 52 C 31 62, 26 67, 17 67 C 8 67, 3 62, 3 52 L 4 16 C 4 8, 7 1, 17 1 Z" fill="#2563eb"/><path d="M8 21 Q17 16 26 21 L24 31 Q17 29 10 31 Z" fill="#0f172a" opacity=".85"/><path d="M10 44 Q17 46 24 44 L25 52 Q17 54 9 52 Z" fill="#0f172a" opacity=".7"/><rect x="13" y="2" width="2.4" height="64" fill="#fff" opacity=".9"/><rect x="18.6" y="2" width="2.4" height="64" fill="#fff" opacity=".9"/><rect x="6" y="2.5" width="6" height="3" rx="1.5" fill="#fef9c3"/><rect x="22" y="2.5" width="6" height="3" rx="1.5" fill="#fef9c3"/><rect x="5" y="64" width="7" height="2.6" rx="1.3" fill="#ef4444"/><rect x="22" y="64" width="7" height="2.6" rx="1.3" fill="#ef4444"/></svg>`
const FLAG = `<svg width="40" height="56" viewBox="0 0 40 56"><defs><pattern id="cf" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#fff"/><rect width="4" height="4" fill="#0f172a"/><rect x="4" y="4" width="4" height="4" fill="#0f172a"/></pattern></defs><rect x="2" y="2" width="3" height="54" rx="1.5" fill="#64748b"/><path d="M5 4 C 15 0, 23 10, 38 5 L 38 27 C 23 32, 15 22, 5 26 Z" fill="url(#cf)" stroke="#0f172a"/></svg>`
const SKILLS = ['React', 'TypeScript', 'Python', 'Node.js', 'Supabase', 'Gemini API']

type Pit = { y: number; ring: HTMLElement }
type Stop = { el: HTMLElement; y: number }

export function startDrive(): () => void {
  const html = document.documentElement
  const svg = document.getElementById('road') as unknown as SVGSVGElement
  const marks = document.getElementById('marks') as HTMLElement
  const car = document.getElementById('car') as HTMLButtonElement
  const tip = document.getElementById('tip') as HTMLElement
  const hdr = document.getElementById('hdr') as HTMLElement
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const sections = [...document.querySelectorAll<HTMLElement>('main section')]
  const off: Array<() => void> = []
  const on = (t: EventTarget, ev: string, fn: EventListener, opts?: AddEventListenerOptions) => {
    t.addEventListener(ev, fn, opts)
    off.push(() => t.removeEventListener(ev, fn, opts))
  }

  car.innerHTML = `<div class="ghost g2">${CAR}</div><div class="ghost g1">${CAR}</div><i class="sl" style="left:2px;height:90px"></i><i class="sl" style="left:12px;height:130px"></i><i class="sl" style="left:22px;height:110px"></i><i class="sl" style="left:31px;height:80px"></i>${CAR}`

  let path!: SVGPathElement, trail!: SVGPathElement, beam!: SVGEllipseElement
  let L = 0, W = 46, startY = 0, finishY = 0, finishLen = 0
  let samples: number[][] = [], pits: Pit[] = [], stops: Stop[] = []
  let flag: HTMLElement | null = null, conf: HTMLElement | null = null
  let carY = 0, lastY = 0, fast = 0, finished = false, raf = 0, dir = 0, turn = 0

  const pageRect = (el: Element) => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height } }
  const lenAtY = (y: number) => { let lo = 0, hi = samples.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (samples[m][2] < y) lo = m + 1; else hi = m } return samples[lo][0] }
  const clampY = (y: number) => Math.min(Math.max(y, startY + 90), finishY - 30)
  const target = () => {
    let t = scrollY + innerHeight * 0.55
    for (const p of pits) { if (Math.abs(t - p.y) < innerHeight * 0.22) { t = p.y; break } }
    if (t > finishY - 200 && scrollY + innerHeight >= document.documentElement.scrollHeight - 40) t = finishY
    return clampY(t)
  }

  function build() {
    const docH = document.documentElement.scrollHeight, vw = document.documentElement.clientWidth, mobile = vw <= 860
    W = mobile ? 22 : 46
    svg.setAttribute('width', String(vw)); svg.setAttribute('height', String(docH)); svg.style.height = docH + 'px'
    const pts: number[][] = []
    if (mobile) {
      const x = vw - 22, fin = pageRect(document.getElementById('contact')!)
      for (let y = 0; y < fin.y + fin.h * 0.6; y += 380) pts.push([x + Math.sin(y / 300) * 5, y])
      pts.push([x, fin.y + fin.h * 0.6])
    } else {
      sections.forEach(s => {
        s.querySelectorAll('.gutter').forEach(g => {
          const r = pageRect(g); if (!r.w) return
          const cx = r.x + r.w / 2; const top = Math.max(r.y, 0), bot = r.y + r.h
          if (g.closest('.sticky')) { const sr = pageRect(s); pts.push([cx, sr.y + 30], [cx + 14, sr.y + sr.h * 0.35], [cx - 14, sr.y + sr.h * 0.7], [cx, sr.y + sr.h - 30]); return }
          if (g.id === 'finishGutter') { pts.push([cx, top + 20], [cx, top + r.h * 0.62]); return }
          pts.push([cx, top + 30], [cx + (pts.length % 2 ? 14 : -14), (top + bot) / 2], [cx, bot - 30])
        })
      })
      pts.sort((a, b) => a[1] - b[1])
      if (pts[0][1] > 0) pts.unshift([pts[0][0], -20])
    }
    // smooth curve through the points (Catmull-Rom as cubic Bezier)
    let d = `M${pts[0][0]} ${pts[0][1]}`
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2
      d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6}, ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6}, ${p2[0]} ${p2[1]}`
    }
    const dash = mobile ? 7 : 12
    svg.innerHTML = `<defs><radialGradient id="beam" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#fde68a" stop-opacity=".7"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></radialGradient></defs>
     <path class="halo" d="${d}" stroke-width="${W + 32}" stroke-linecap="round"/><path class="sh" d="${d}" stroke-width="${W + 8}" stroke-linecap="round"/>
     <path class="as" d="${d}" stroke-width="${W}" stroke-linecap="round"/><path class="ln" d="${d}" stroke-width="2" stroke-dasharray="${dash} ${dash}"/>
     <path class="tr" d="${d}" stroke-width="3" stroke-linecap="round" opacity=".6"/><ellipse id="beamE" rx="22" ry="46" fill="url(#beam)"/>`
    path = svg.querySelector('.as') as SVGPathElement; L = path.getTotalLength()
    trail = svg.querySelector('.tr') as SVGPathElement; beam = svg.querySelector('#beamE') as SVGEllipseElement
    samples = []; for (let l = 0; l <= L; l += 3) { const p = path.getPointAtLength(l); samples.push([l, p.x, p.y]) }
    startY = samples[0][2]; finishY = samples[samples.length - 1][2]

    marks.innerHTML = ''
    const at = (y: number) => { const s = lenAtY(y), p = path.getPointAtLength(s), q = path.getPointAtLength(Math.min(L, s + 2)); return { s, x: p.x, y: p.y, ang: Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI } }
    const put = (cls: string, inner: string, y: number, side: number) => {
      const a = at(y), e = document.createElement('div'); e.className = cls; e.innerHTML = inner; marks.appendChild(e)
      const gap = W / 2 + 16; e.style.top = (a.y - 14) + 'px'
      if (side > 0) e.style.left = (a.x + gap) + 'px'; else { e.style.left = (a.x - gap) + 'px'; e.style.transform = 'translateX(-100%)' }
      return e
    }
    stops = sections.map((s, i) => { const r = pageRect(s); const y = i ? r.y + 40 : Math.max(startY + 150, 130); return { el: put('pin', `<i></i>${s.dataset.stop}`, y, i % 2 ? -1 : 1), y } })
    const c = pageRect(document.getElementById('compile')!)
    SKILLS.forEach((t, i) => put('sign', t, c.y + c.h * (0.2 + i * 0.13), i % 2 ? -1 : 1))
    pits = [...document.querySelectorAll('.pit')].map(p => {
      const r = pageRect(p.querySelector('.info') || p), a = at(r.y + r.h / 2)
      const ring = document.createElement('div'); ring.className = 'ring'; ring.style.left = a.x + 'px'; ring.style.top = a.y + 'px'; marks.appendChild(ring)
      return { y: a.y, ring }
    })
    // street lights at fixed "random" spots, so they don't jump around between visits
    let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
    for (let l = 220; l < L - 260; l += 300 + rnd() * 320) {
      const a = path.getPointAtLength(l), b = path.getPointAtLength(l + 2)
      const ang = Math.atan2(b.y - a.y, b.x - a.x), side = rnd() < 0.5 ? -1 : 1, nx = -Math.sin(ang) * side, ny = Math.cos(ang) * side, o = W / 2 + (mobile ? 9 : 16)
      const e = document.createElement('div'); e.className = 'lamp'; e.style.left = (a.x + nx * o) + 'px'; e.style.top = (a.y + ny * o) + 'px'
      e.style.setProperty('--a', (Math.atan2(-ny, -nx) * 180 / Math.PI) + 'deg'); e.style.setProperty('--arm', (mobile ? 10 : 20) + 'px')
      e.innerHTML = '<i class="pool"></i><i class="arm"></i><i class="pole"></i><i class="head"></i>'; marks.appendChild(e)
    }
    // finish line, flag and confetti
    const fa = at(finishY - 70); finishLen = fa.s
    const ch = document.createElement('div'); ch.className = 'checker'; ch.style.width = (W + 8) + 'px'; ch.style.left = (fa.x - (W + 8) / 2) + 'px'; ch.style.top = (fa.y - 8) + 'px'; ch.style.transform = `rotate(${fa.ang - 90}deg)`; marks.appendChild(ch)
    flag = document.createElement('div'); flag.className = 'flag'; flag.innerHTML = FLAG; flag.style.left = (fa.x + W / 2 + 6) + 'px'; flag.style.top = (fa.y - 56) + 'px'; marks.appendChild(flag)
    conf = document.createElement('div'); conf.className = 'confetti'
    conf.innerHTML = ['#2563eb', '#16a34a', '#fbbf24', '#2563eb', '#16a34a', '#fbbf24', '#2563eb', '#ef4444'].map((col, i) => `<i style="left:${fa.x}px;top:${fa.y}px;background:${col}" data-dx="${Math.cos(i * 0.8) * 90}" data-dy="${-30 - Math.abs(Math.sin(i * 1.3)) * 90}" data-r="${i * 47}"></i>`).join('')
    marks.appendChild(conf)
    finished = false
    carY = reduce ? Math.max(startY + 260, 300) : clampY(target())
    draw()
  }

  function draw() {
    if (!samples.length) return
    const s = lenAtY(carY), p = path.getPointAtLength(s), q = path.getPointAtLength(Math.min(L, s + 2)), ang = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI
    const k = innerWidth <= 860 ? 0.62 : 1, night = html.classList.contains('night')
    car.style.transform = `translate(${p.x}px,${p.y}px) rotate(${ang + 90 + turn}deg) scale(${k})`
    trail.setAttribute('stroke-dasharray', `${s} ${L}`)
    const ry = night ? 110 : 46
    beam.setAttribute('rx', String((night ? 30 : 22) * k)); beam.setAttribute('ry', String(ry * k))
    beam.setAttribute('transform', `translate(${p.x},${p.y}) rotate(${ang - 90 + turn}) translate(0,${(26 + ry) * k})`)
    tip.style.left = (p.x + 26 * k) + 'px'; tip.style.top = (p.y - 22) + 'px'
    stops.forEach(st => st.el.classList.toggle('passed', carY >= st.y - 5))
    pits.forEach(pt => pt.ring.classList.toggle('live', Math.abs(carY - pt.y) < 4))
    const fin = s >= finishLen
    if (fin !== finished && flag && conf) {
      finished = fin; flag.classList.toggle('up', fin); conf.classList.toggle('go', fin)
      conf.querySelectorAll<HTMLElement>('i').forEach(i => { i.style.transform = fin ? `translate(${i.dataset.dx}px,${i.dataset.dy}px) rotate(${i.dataset.r}deg)` : 'none' })
    }
  }

  // build section: layers split apart and the laptop fills up
  const cS = document.getElementById('compile')!
  const cl = ['cl1', 'cl2', 'cl3'].map(id => document.getElementById(id)!)
  const fill = document.getElementById('fill')!, pct = document.getElementById('pct')!, barI = document.getElementById('barI')!
  const ghost = document.querySelector<HTMLElement>('.ghostui')
  const labels = [...document.querySelectorAll<HTMLElement>('#labels span')]
  const fly = document.getElementById('flying')!
  fly.innerHTML = ['&lt;/&gt;', '{ }', '=&gt;', '()', 'tsx', 'const', '[ ]', ';', '&lt;/&gt;', 'async', '{ }', '=&gt;'].map((t, i) => `<span style="top:${30 + (i * 37) % 45}%">${t}</span>`).join('')
  const flyEls = [...fly.children] as HTMLElement[]
  function compile() {
    const r = cS.getBoundingClientRect(), p = reduce ? 0.6 : Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)))
    cl.forEach((e, i) => { e.style.transform = `translateZ(${(i + 1) * (14 + p * 46)}px)` })
    labels.forEach((e, i) => e.style.setProperty('--o', String(Math.min(1, Math.max(0, p * 4 - i * 0.5)))))
    const v = Math.round(p * 100)
    ghost?.style.setProperty('--g', String(p))
    fill.style.setProperty('--p', v + '%'); barI.style.setProperty('--p', v + '%'); pct.textContent = v === 100 ? 'done' : v + '%'
    flyEls.forEach((e, i) => { const ph = (p * 3 + i / flyEls.length) % 1, live = p > 0.03 && p < 0.97; e.style.left = (38 + ph * 30) + '%'; e.style.opacity = live ? String(Math.sin(ph * Math.PI) * 0.9) : '0' })
  }

  function tick() {
    if (!reduce) {
      const t = target(), dy = t - carY; carY += dy * 0.12; if (Math.abs(dy) < 0.3) carY = t
      // U-turn: face the way the car is driving (down = 0deg, up = 180deg)
      if (dy < -6) dir = 180; else if (dy > 6) dir = 0
      const dt = dir - turn; turn = Math.abs(dt) < 0.5 ? dir : turn + dt * 0.14
      const v = Math.abs(scrollY - lastY); lastY = scrollY; fast = v > 28 ? 12 : Math.max(0, fast - 1); car.classList.toggle('fast', fast > 0)
    }
    draw(); compile(); raf = requestAnimationFrame(tick)
  }

  // hero code block follows the mouse
  const hs = document.getElementById('heroSlab')
  if (!reduce && hs) on(document.getElementById('home')!, 'pointermove', e => {
    const pe = e as PointerEvent, x = pe.clientX / innerWidth - 0.5, y = pe.clientY / innerHeight - 0.5
    hs.style.setProperty('--rz', (-38 + x * 16) + 'deg'); hs.style.setProperty('--rx', (58 - y * 12) + 'deg')
  })

  // clicking the car drives to the next stop, and from the finish back to the top
  on(car, 'click', () => {
    const y = scrollY + innerHeight * 0.3
    const next = sections.map(s => pageRect(s).y).find(t => t > y + 40)
    const pitYs = pits.map(p => p.y - innerHeight * 0.55).filter(t => t > scrollY + 40)
    const n = [...(next !== undefined ? [next - 70] : []), ...pitYs].sort((a, b) => a - b)[0]
    scrollTo({ top: n === undefined ? 0 : n, behavior: reduce ? 'auto' : 'smooth' })
    tip.classList.add('gone')
  })
  on(window, 'scroll', () => {
    if (scrollY > 60) tip.classList.add('gone')
    hdr.classList.toggle('scrolled', scrollY > 20)
    const mid = scrollY + innerHeight * 0.4; let cur = 'home'
    sections.forEach(s => { if (pageRect(s).y <= mid) cur = s.id })
    document.querySelectorAll('.links a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur))
  }, { passive: true })

  // laptops turn to face you when their pit stop comes into view
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting)), { threshold: 0.35 })
  document.querySelectorAll('.pit').forEach(p => io.observe(p))
  let rt = 0
  const rebuild = () => { clearTimeout(rt); rt = window.setTimeout(build, 120) }
  const ro = new ResizeObserver(rebuild); ro.observe(document.body)
  on(window, 'load', build)
  document.fonts?.ready.then(() => rebuild())

  build(); raf = requestAnimationFrame(tick)

  return () => {
    cancelAnimationFrame(raf); clearTimeout(rt); io.disconnect(); ro.disconnect(); off.forEach(f => f())
    marks.innerHTML = ''; svg.innerHTML = ''; car.innerHTML = ''
  }
}
