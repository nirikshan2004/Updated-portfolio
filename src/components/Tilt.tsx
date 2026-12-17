import { useRef } from 'react'
import type { ReactNode, PointerEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'

// Gives its children a light 3D tilt that follows the mouse.
// It stays flat for touch screens and for people who turn off motion.
type TiltProps = {
  children: ReactNode
  className?: string
  max?: number // how far it can tilt, in degrees
  glare?: boolean // a soft light that follows the mouse
}

const Tilt = ({ children, className, max = 6, glare = true }: TiltProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const spring = { stiffness: 180, damping: 18, mass: 0.6 }
  const rotateX = useSpring(useTransform(y, [0, 1], [max, -max]), spring)
  const rotateY = useSpring(useTransform(x, [0, 1], [-max, max]), spring)
  const glareX = useTransform(x, v => `${v * 100}%`)
  const glareY = useTransform(y, v => `${v * 100}%`)
  const glareBg = useTransform([glareX, glareY], ([gx, gy]) => `radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,.35), transparent 55%)`)

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return
    const box = ref.current.getBoundingClientRect()
    x.set((e.clientX - box.left) / box.width)
    y.set((e.clientY - box.top) / box.height)
  }
  const onLeave = () => { x.set(0.5); y.set(0.5) }

  return (
    <div className={`tilt ${className ?? ''}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.div ref={ref} className="tilt__inner" style={reduce ? undefined : { rotateX, rotateY }}>
        {children}
        {glare && !reduce && <motion.span className="tilt__glare" aria-hidden="true" style={{ background: glareBg }} />}
      </motion.div>
    </div>
  )
}

export default Tilt
