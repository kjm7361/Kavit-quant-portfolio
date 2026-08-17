import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const PANELS = [
  {
    title: 'Computer Science',
    code: 'CS',
    color: '#60a5fa',
    items: [
      'Data Structures & Algorithms',
      'Systems Programming',
      'Object-Oriented Design',
      'Computer Architecture',
      'Programming Languages',
    ],
  },
  {
    title: 'Mathematics',
    code: 'MATH',
    color: '#a78bfa',
    items: [
      'Probability Theory',
      'Mathematical Statistics',
      'Real Analysis',
      'Numerical Analysis',
      'Differential Equations',
    ],
  },
  {
    title: 'Economics',
    code: 'ECON',
    color: '#34d399',
    items: [
      'Microeconomic Analysis',
      'Macroeconomic Analysis',
      'Market Structure',
      'Economic Modeling',
      'Incentives & Equilibrium',
    ],
  },
  {
    title: 'Quant Finance',
    code: 'QUANT',
    color: '#f59e0b',
    items: [
      'Statistical Arbitrage',
      'Options Pricing',
      'Market Microstructure',
      'Monte Carlo Simulation',
      'Risk & Portfolio Analytics',
    ],
  },
  {
    title: 'Skills',
    code: 'TOOLS',
    color: '#22d3ee',
    items: [
      'Python · C++ · SQL',
      'NumPy · Pandas · JAX',
      'PyTorch · Plotly',
      'React · FastAPI',
      'Docker · AWS',
    ],
  },
]

function Panel({ panel, index, inView }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.45, delay: 0.08 + index * 0.07, ease: 'easeOut' }}
      className="min-w-0 overflow-hidden rounded-xl"
      style={{
        background: '#050a12',
        border: `1px solid ${panel.color}30`,
        boxShadow: `0 16px 40px rgba(0,0,0,0.3)`,
      }}
    >
      <div className="px-4 py-3" style={{ borderBottom: `1px solid ${panel.color}25` }}>
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="font-mono text-[9px] tracking-[0.2em]" style={{ color: panel.color }}>
            {panel.code}
          </span>
          <span className="font-mono text-[8px] text-white/20">0{index + 1}</span>
        </div>
        <h3 className="font-mono text-sm font-bold text-white">{panel.title}</h3>
      </div>

      <div>
        {panel.items.map((item, itemIndex) => (
          <div
            key={item}
            className="flex min-h-12 items-center gap-2 px-4 py-2.5"
            style={{ borderBottom: itemIndex < panel.items.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}
          >
            <span className="font-mono text-[8px] text-white/15">
              {String(itemIndex + 1).padStart(2, '0')}
            </span>
            <span className="font-mono text-[10px] leading-4 text-white/55">{item}</span>
          </div>
        ))}
      </div>
    </motion.article>
  )
}

export default function Coursework() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="skills" className="relative overflow-hidden px-6 py-24" style={{ background: '#010407' }}>
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(circle at 50% 0%, rgba(59,130,246,0.09), transparent 42%)',
      }} />

      <div ref={ref} className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-300/60">
            Foundation &amp; toolkit
          </p>
          <h2 className="text-3xl font-bold text-white md:text-4xl" style={{ fontFamily: '"Playfair Display", Georgia, serif' }}>
            What I bring to the table
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {PANELS.map((panel, index) => (
            <Panel key={panel.code} panel={panel} index={index} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
