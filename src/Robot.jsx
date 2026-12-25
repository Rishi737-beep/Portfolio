import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

// one pose per section: arm angles and what Pip says (right arm raised up to 75°)
const poses = {
  top: { l: 10, r: -75, say: 'Hi! I’m Kai. Touch me for info.', wave: true },
  projects: { l: 65, r: -75, say: 'Pick a project. LedgerMind is the big one.' },
  about: { l: 30, r: -30, say: 'This is the person behind the code.' },
  skills: { l: 60, r: -60, say: 'The toolbox.' },
  contact: { l: 75, r: -75, say: 'Say hello!' },
}

const facts = [
  'I’m Rish, an AI Engineer and AI Agent Developer.',
  'Flagship project: LedgerMind AI, a personal finance app with invoice OCR.',
  'Also built: Travel Memory Vault (in progress) and NexusHR.',
  'Studying Information Technology at UPL University. Graduating 2028.',
  'Email me: rishicsolanki1548@gmail.com',
]

export function Pip({ on }) {
  const [id, setId] = useState('top')
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 22 }), sy = useSpring(y, { stiffness: 260, damping: 22 })
  const ex = useTransform(sx, v => v * 7), ey = useTransform(sy, v => v * 8), lean = useTransform(sx, v => v * 7)
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setId(e.target.id)), { rootMargin: '-50% 0px -49% 0px' })
    Object.keys(poses).forEach(k => { const el = document.getElementById(k); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  const box = useRef(null)
  useEffect(() => {
    // aim from Kai's eyes to the pointer
    const move = e => {
      const b = box.current?.querySelector('svg')?.getBoundingClientRect()
      if (!b) return
      const dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height * .35), d = Math.hypot(dx, dy) || 1
      const pull = Math.min(1, d / 120)
      x.set(dx / d * pull); y.set(dy / d * pull)
    }
    addEventListener('pointermove', move); addEventListener('pointerdown', move)
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerdown', move) }
  }, [])
  const p = poses[id]
  const atHero = id === 'top'
  const [fact, setFact] = useState(-1), [open, setOpen] = useState(false)
  const tell = () => { setFact(f => (f + 1) % facts.length); setOpen(true) }
  const arm = (side, px, angle) => (
    <motion.g style={{ originX: `${px}px`, originY: '130px', transformBox: 'view-box' }}
      animate={{ rotate: on && p.wave && side === 'r' ? [angle, angle + 22, angle] : angle }}
      transition={on && p.wave && side === 'r' ? { repeat: Infinity, duration: .75, ease: 'easeInOut' } : { type: 'spring', stiffness: 120, damping: 10 }}>
      <path d={`M${px} 130v70`} stroke="#ff6b57" strokeWidth="22" strokeLinecap="round"/><circle cx={px} cy="205" r="13" fill="#ffd9bd" stroke="#14161f" strokeWidth="5"/>
    </motion.g>
  )
  return (
    <div ref={box} aria-hidden={atHero} className={'pointer-events-none fixed bottom-2 right-2 z-40 w-20 transition-all duration-300 sm:w-24 lg:right-4 lg:w-32 xl:right-5 xl:w-44 ' + (atHero ? 'invisible translate-y-4 opacity-0' : 'visible translate-y-0 opacity-100')}>
      <p aria-live="polite" className={'mb-2 rounded-2xl border-2 border-[#14161f] bg-white p-2.5 text-center text-xs font-semibold leading-snug text-[#14161f] shadow-[0_6px_16px_rgba(20,22,31,0.18)] xl:p-3 xl:text-sm ' + (open ? 'absolute bottom-full right-0 w-[min(14rem,calc(100vw-1.5rem))] lg:static lg:w-auto' : 'hidden lg:block')}>{open ? facts[fact] : p.say}</p>
      <button aria-label="Ask Kai about Rish" tabIndex={atHero ? -1 : undefined} className={(atHero ? 'pointer-events-none' : 'pointer-events-auto') + ' block w-full cursor-pointer'} onClick={e => e.detail === 0 || e.nativeEvent.pointerType !== 'mouse' ? tell() : null} onPointerEnter={e => e.pointerType === 'mouse' && tell()} onPointerLeave={e => e.pointerType === 'mouse' && setOpen(false)}>
      {/* key replays the squash and stretch hop on every section change */}
      <motion.svg key={id} aria-hidden viewBox="0 0 260 300" style={{ rotate: lean }} className="w-full overflow-visible"
        initial={on ? { y: 0, scaleY: 1 } : false} animate={on ? { y: [0, 12, -55, 0, 0], scaleY: [1, .82, 1.1, .9, 1] } : {}} transition={{ duration: .75 }}>
        <path d="M108 235v48M152 235v48" stroke="#14161f" strokeWidth="24" strokeLinecap="round"/>
        {arm('l', 72, p.l)}{arm('r', 188, p.r)}
        <path d="M78 165q52-30 104 0l8 80q-60 18-120 0Z" fill="#ff6b57" stroke="#14161f" strokeWidth="5"/>
        <path d="M112 160l18 26 18-26M118 184v28M142 184v28" fill="none" stroke="#fff" strokeWidth="4"/>
        <path d="M62 82C62 40 92 22 130 22s68 18 68 60c0 48-34 82-68 82S62 130 62 82Z" fill="#ffd9bd" stroke="#14161f" strokeWidth="5"/>
        {[102, 158].map(c => <g key={c}>
          <ellipse cx={c} cy="105" rx="17" ry="21" fill="#fff"/>
          <motion.g style={{ x: ex, y: ey }}><ellipse cx={c} cy="107" rx="11" ry="15" fill="#2337c6"/><circle cx={c} cy="109" r="6" fill="#14161f"/><circle cx={c + 4} cy="100" r="4.5" fill="#fff"/></motion.g>
          <path d={`M${c - 20} 88q20-13 40 0`} fill="none" stroke="#14161f" strokeWidth="6" strokeLinecap="round"/></g>)}
        <path d="M54 108L48 62l20 6-6-36 32 12 8-34 28 24 30-22 8 34 34-6-10 30 22 10-22 14 8 34-24-20-6-34-18 18-4-28-24 28-2-26-32 30 2-24-18 20Z" fill="#14161f" stroke="#7de2d1" strokeWidth="3" strokeLinejoin="round"/>
        <path d="M76 128h16M168 128h16" stroke="#ff6b57" strokeWidth="5" strokeLinecap="round"/>
        <path d="M118 137q12 14 24 0Z" fill="#14161f"/>
      </motion.svg>
      </button>
    </div>
  )
}

