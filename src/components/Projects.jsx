import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const projects = [
  {
    title: 'C++ Limit Order Book Engine',
    subtitle: 'Price-time priority · FIFO matching · backtesting module',
    desc: 'Built a low-latency C++ limit order book and matching engine with price-time priority, FIFO queues, order validation, and trade event generation. Implemented O(1) append/remove at each price level using intrusive doubly-linked lists with active order tracking and aggregate book-state invariants. Added a full backtesting module: mean-reversion strategy, position/PnL tracking, Sharpe/drawdown reporting, and CSV market data replay. CMake build with GoogleTest suite and release-mode benchmarks.',
    tags: ['C++20', 'CMake', 'GoogleTest', 'Benchmarks'],
    icon: '⚙',
    gradient: 'linear-gradient(135deg, #0f0a00 0%, #1c1400 35%, #2e2000 60%, #3d2d00 100%)',
    glow: 'rgba(245,158,11,0.28)',
    accent: '#f59e0b',
    github: 'https://github.com/kjm7361/lob-engine',
    featured: true,
    stat: { label: 'Jul 2026', value: 'C++20' },
    status: 'COMPLETE',
    metrics: ['25M add/sec', '41M match/sec', '41/41 tests'],
  },
  {
    title: 'Microstructure Alpha Engine',
    subtitle: 'Real-time order book analytics · Alpaca WebSocket',
    desc: 'Built a real-time microstructure platform streaming live order book data via Alpaca WebSocket, implementing Kyle\'s Lambda, Almgren-Chriss optimal execution, and Order Flow Imbalance signal generation. Estimated price impact via rolling OLS on signed order flow; solved optimal execution trajectory using quadratic optimization, minimizing market impact cost vs. VWAP benchmark. Decomposed bid-ask spreads into information, inventory, and processing components using Glosten-Milgrom approximation; visualized models live in a Bloomberg-style terminal dashboard.',
    tags: ['Python', 'FastAPI', 'React', 'Alpaca API'],
    icon: '📡',
    gradient: 'linear-gradient(135deg, #0a1628 0%, #0d2137 35%, #0a3352 60%, #0e4d6e 100%)',
    glow: 'rgba(0,200,255,0.35)',
    accent: '#00c8ff',
    github: 'https://github.com/kjm7361/microstructure-alpha-engine',
    stat: { label: 'Jun 2026 – Present', value: 'Python' },
    status: 'ACTIVE',
    metrics: ['Kyle\'s λ', 'OFI signals', 'VWAP bench'],
  },
  {
    title: 'Market Regime Detection',
    subtitle: 'Hidden Markov Model · bull & bear classification',
    desc: 'Built a Hidden Markov Model to classify bull and bear market regimes using historical equity return data. Developed regime-based trading strategies and evaluated performance using Sharpe ratio, volatility, drawdowns, and risk-adjusted returns. Analyzed state transitions and market behavior to improve portfolio allocation and risk management decisions.',
    tags: ['Python', 'hmmlearn', 'NumPy', 'Pandas'],
    icon: '🧠',
    gradient: 'linear-gradient(135deg, #064e3b 0%, #065f46 35%, #047857 60%, #059669 100%)',
    glow: 'rgba(5,150,105,0.4)',
    accent: '#34d399',
    github: 'https://github.com/kjm7361',
    stat: { label: 'May 2026', value: 'Python' },
    status: 'COMPLETE',
    metrics: ['HMM states', 'Sharpe eval', 'Regime P/L'],
  },
  {
    title: 'Algorithmic Trading Dashboard',
    subtitle: 'Streamlit · Alpaca paper trading · backtesting',
    desc: 'Developed a multi-page Streamlit application connected to Alpaca\'s paper trading environment. Structured the codebase across backtesting, signals, risk, and execution modules for scalability. Implemented portfolio analytics including equity curves, drawdowns, turnover, Sharpe ratio, volatility, and performance metrics.',
    tags: ['Python', 'Streamlit', 'Alpaca API', 'Pandas'],
    icon: '📊',
    gradient: 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #2563eb 100%)',
    glow: 'rgba(37,99,235,0.45)',
    accent: '#93c5fd',
    github: 'https://github.com/kjm7361',
    stat: { label: 'Mar – Apr 2026', value: 'Python' },
    status: 'COMPLETE',
    metrics: ['Factor signals', 'Risk engine', 'Monte Carlo'],
  },
]

/* ── terminal clock ──────────────────────────────── */
function TerminalClock() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  const pad = n => String(n).padStart(2, '0')
  return (
    <span style={{ color: 'rgba(245,158,11,0.5)', fontFamily: 'monospace', fontSize: '0.7rem' }}>
      {pad(time.getHours())}:{pad(time.getMinutes())}:{pad(time.getSeconds())} ET
    </span>
  )
}

/* ── modal ───────────────────────────────────────── */
function Modal({ p, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: 'rgba(0,0,0,0.90)', backdropFilter: 'blur(12px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.88, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.88, opacity: 0, y: 20 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="relative w-full max-w-xl rounded-2xl overflow-hidden"
        style={{
          background: '#080808',
          border: `1px solid ${p.accent}30`,
          boxShadow: `0 40px 80px ${p.glow}, 0 0 0 1px ${p.accent}15`,
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Terminal top bar */}
        <div
          className="flex items-center justify-between px-4 py-2.5"
          style={{ background: 'rgba(255,255,255,0.03)', borderBottom: `1px solid ${p.accent}20` }}
        >
          <div className="flex items-center gap-2">
            <span style={{ color: p.accent, fontFamily: 'monospace', fontSize: '0.68rem', letterSpacing: '0.08em' }}>
              PROJECT://
            </span>
            <span style={{ fontFamily: 'monospace', fontSize: '0.68rem', color: 'rgba(255,255,255,0.35)' }}>
              {p.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="font-mono text-[10px] px-2 py-0.5 rounded"
              style={{
                background: p.status === 'ACTIVE' ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.06)',
                color: p.status === 'ACTIVE' ? '#22c55e' : 'rgba(255,255,255,0.4)',
                border: p.status === 'ACTIVE' ? '1px solid rgba(34,197,94,0.25)' : '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {p.status === 'ACTIVE' ? '● ACTIVE' : '◎ COMPLETE'}
            </span>
            <button onClick={onClose} style={{ color: 'rgba(255,255,255,0.3)', fontSize: '1rem', lineHeight: 1 }}
              className="hover:text-white transition-colors">✕</button>
          </div>
        </div>

        {/* Gradient header */}
        <div className="relative h-36 flex flex-col justify-end p-5" style={{ background: p.gradient }}>
          <div className="absolute inset-0" style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 24px, rgba(255,255,255,0.015) 24px, rgba(255,255,255,0.015) 25px)',
          }} />
          <h3 style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: '1.35rem', fontWeight: 700, color: '#fff', position: 'relative' }}>
            {p.title}
          </h3>
          <p className="text-white/55 text-sm font-mono mt-0.5" style={{ position: 'relative' }}>{p.subtitle}</p>
        </div>

        <div className="p-5">
          {/* Stat row */}
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span className="font-mono text-xs px-2.5 py-1 rounded" style={{ background: `${p.glow}`, border: `1px solid ${p.accent}30`, color: p.accent }}>
              {p.stat.value}
            </span>
            <span className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{p.stat.label}</span>
            {p.metrics.map(m => (
              <span key={m} className="font-mono text-[10px] px-2 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.45)' }}>
                {m}
              </span>
            ))}
          </div>

          <p className="text-white/60 text-sm leading-relaxed mb-5" style={{ fontFamily: 'sans-serif' }}>{p.desc}</p>

          <div className="flex flex-wrap gap-2 mb-5">
            {p.tags.map(t => (
              <span key={t} className="font-mono text-xs px-2.5 py-1 rounded"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }}>
                {t}
              </span>
            ))}
          </div>

          <a href={p.github} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2 rounded font-mono text-sm font-medium transition-all hover:opacity-80"
            style={{ background: p.accent, color: '#000' }}>
            → VIEW ON GITHUB
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── project card ────────────────────────────────── */
function Card({ p, index, onClick, featured }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, margin: '-40px' })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.button
      ref={ref}
      initial={{ opacity: 0, y: featured ? 30 : 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -5 }}
      onClick={onClick}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative text-left rounded-2xl overflow-hidden w-full group"
      style={{
        minHeight: featured ? 320 : 270,
        background: p.gradient,
        boxShadow: hovered
          ? `0 24px 55px ${p.glow}, 0 0 0 1px ${p.accent}25`
          : `0 6px 24px ${p.glow}55`,
        transition: 'box-shadow 0.3s ease',
      }}
    >
      {/* Scanline overlay — subtle quant terminal texture */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'repeating-linear-gradient(0deg, transparent, transparent 22px, rgba(0,0,0,0.06) 22px, rgba(0,0,0,0.06) 23px)',
      }} />

      {/* Gloss */}
      <div className="absolute inset-0 opacity-25 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at 25% 15%, rgba(255,255,255,0.28) 0%, transparent 55%)',
      }} />

      {/* Hover shimmer */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%)' }}
      />

      {/* Top-right: status + icon */}
      <div className="absolute top-5 right-5 flex flex-col items-end gap-2">
        <span
          className="font-mono text-[9px] px-1.5 py-0.5 rounded tracking-wider"
          style={{
            background: p.status === 'ACTIVE' ? 'rgba(34,197,94,0.15)' : 'rgba(0,0,0,0.35)',
            color: p.status === 'ACTIVE' ? '#22c55e' : 'rgba(255,255,255,0.35)',
            border: p.status === 'ACTIVE' ? '1px solid rgba(34,197,94,0.3)' : '1px solid rgba(255,255,255,0.12)',
          }}
        >
          {p.status === 'ACTIVE' ? '● ACTIVE' : '◎ DONE'}
        </span>
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
          style={{
            background: 'rgba(0,0,0,0.3)',
            backdropFilter: 'blur(8px)',
            border: `1px solid ${p.accent}30`,
            boxShadow: hovered ? `0 0 18px ${p.accent}50` : 'none',
            transition: 'box-shadow 0.3s',
          }}
        >
          {p.icon}
        </div>
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-5">
        {/* Language + date badge */}
        <div className="mb-2.5">
          <span
            className="font-mono text-[10px] px-2 py-0.5 rounded tracking-wide"
            style={{ background: 'rgba(0,0,0,0.4)', color: p.accent, border: `1px solid ${p.accent}35` }}
          >
            {p.stat.value} · {p.stat.label}
          </span>
        </div>

        <h3
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontSize: featured ? '1.5rem' : '1.15rem',
            fontWeight: 700,
            color: '#fff',
            lineHeight: 1.2,
            textShadow: '0 2px 8px rgba(0,0,0,0.5)',
          }}
        >
          {p.title}
        </h3>
        <p className="mt-1 text-white/55 text-sm font-mono">{p.subtitle}</p>

        {/* Metric chips */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {p.metrics.map(m => (
            <span key={m} className="font-mono text-[9px] px-1.5 py-0.5 rounded"
              style={{ background: 'rgba(0,0,0,0.35)', color: p.accent, border: `1px solid ${p.accent}25` }}>
              {m}
            </span>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.tags.slice(0, 4).map(t => (
            <span key={t} className="font-mono text-[9px] px-1.5 py-0.5 rounded text-white/55"
              style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.12)' }}>
              {t}
            </span>
          ))}
        </div>

        <motion.div
          animate={{ x: hovered ? 4 : 0, opacity: hovered ? 0.9 : 0.35 }}
          className="mt-3 font-mono text-xs"
          style={{ color: p.accent }}
        >
          → OPEN
        </motion.div>
      </div>
    </motion.button>
  )
}

/* ── section ─────────────────────────────────────── */
export default function Projects() {
  const [active, setActive] = useState(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, margin: '-60px' })
  const [cursor, setCursor] = useState(true)

  useEffect(() => {
    const t = setInterval(() => setCursor(c => !c), 530)
    return () => clearInterval(t)
  }, [])

  return (
    <>
      <section id="projects" className="relative overflow-hidden" style={{ background: '#050505' }}>

        {/* ── Terminal-style header ── */}
        <div
          ref={ref}
          className="relative px-8 pt-20 pb-14 overflow-hidden"
          style={{ background: 'linear-gradient(to bottom, #050a05 0%, #070d07 50%, #050505 100%)' }}
        >
          {/* Faint grid */}
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: 'linear-gradient(rgba(245,158,11,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.025) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }} />

          {/* Amber glow blob */}
          <div className="absolute pointer-events-none" style={{
            top: '10%', left: '10%', width: 500, height: 280,
            background: 'radial-gradient(ellipse, rgba(245,158,11,0.07) 0%, transparent 70%)',
            filter: 'blur(50px)',
          }} />
          <div className="absolute pointer-events-none" style={{
            top: '20%', right: '8%', width: 350, height: 200,
            background: 'radial-gradient(ellipse, rgba(0,200,255,0.05) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative z-10 max-w-5xl mx-auto"
          >
            {/* Terminal prompt */}
            <div className="flex items-center gap-2 mb-4">
              <span style={{ fontFamily: 'monospace', fontSize: '0.72rem', color: 'rgba(245,158,11,0.5)', letterSpacing: '0.04em' }}>
                kjm@quant:~$
              </span>
              <span style={{ fontFamily: 'monospace', fontSize: '0.72rem', color: 'rgba(255,255,255,0.3)' }}>
                ls projects/ --sort=date
              </span>
              <span style={{ fontFamily: 'monospace', fontSize: '0.72rem', color: 'rgba(245,158,11,0.6)', opacity: cursor ? 1 : 0 }}>█</span>
            </div>

            {/* Title */}
            <h2
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: 'clamp(3rem, 7.5vw, 6.5rem)',
                fontWeight: 900,
                color: '#fff',
                lineHeight: 0.95,
                letterSpacing: '-0.03em',
                textShadow: '0 0 60px rgba(245,158,11,0.12)',
              }}
            >
              My<br />Projects
            </h2>

            {/* Status bar */}
            <div className="flex items-center gap-4 mt-5 flex-wrap">
              <span style={{ fontFamily: 'monospace', fontSize: '0.65rem', color: 'rgba(245,158,11,0.55)', letterSpacing: '0.08em' }}>
                {projects.length} PROJECTS FOUND
              </span>
              <span style={{ color: 'rgba(255,255,255,0.1)', fontSize: '0.65rem' }}>·</span>
              <span style={{ fontFamily: 'monospace', fontSize: '0.65rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.06em' }}>
                C++, Python
              </span>
              <span style={{ color: 'rgba(255,255,255,0.1)', fontSize: '0.65rem' }}>·</span>
              <TerminalClock />
            </div>
          </motion.div>
        </div>

        {/* ── Cards ── */}
        <div className="px-6 pb-20 max-w-5xl mx-auto">
          <div className="mb-5">
            <Card p={projects[0]} index={0} onClick={() => setActive(projects[0])} featured />
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {projects.slice(1).map((p, i) => (
              <Card key={p.title} p={p} index={i + 1} onClick={() => setActive(p)} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="mt-10 text-center"
          >
            <a
              href="https://github.com/kjm7361"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs text-white/25 hover:text-white/60 transition-colors tracking-wider"
            >
              → MORE ON GITHUB
            </a>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {active && <Modal p={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </>
  )
}
