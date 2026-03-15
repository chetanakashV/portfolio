import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const stats = [
  { value: '2+', label: 'Years Experience' },
  { value: '1K+', label: 'Concurrent Users Supported' },
  { value: '90%', label: 'Query Time Reduction' },
  { value: '40%', label: 'Faster Deployments' },
]

export default function About() {
  const [ref, inView] = useInView(0.15)

  return (
    <section id="about" style={{ padding: '100px 0' }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">about me</p>
          <h2 className="section-title">Who I Am</h2>
          <div className="section-divider" />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}>
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p style={{ color: 'var(--text-dim)', lineHeight: 2, fontSize: '1.05rem', marginBottom: 24 }}>
              I'm a full-stack engineer who loves turning complex problems into elegant, scalable solutions.
              Currently at <span style={{ color: 'var(--cyan)' }}>Ixigo (Abhibus)</span>, where I've led backend
              migrations, redesigned schemas for 10x query performance, and built microservices frameworks
              adopted across teams.
            </p>
            <p style={{ color: 'var(--text-dim)', lineHeight: 2, fontSize: '1.05rem', marginBottom: 24 }}>
              My toolkit spans the full stack — from React frontends and Node.js APIs to AWS infrastructure
              and Kafka pipelines. I care deeply about <span style={{ color: 'var(--purple)' }}>system reliability</span>,
              clean architecture, and delivering real-world impact.
            </p>
            <p style={{ color: 'var(--text-dim)', lineHeight: 2, fontSize: '1.05rem' }}>
              Graduated from <span style={{ color: 'var(--cyan)' }}>BITS Pilani</span> with a B.E. in Computer
              Science. When I'm not engineering systems, I'm exploring algorithms and distributed systems theory.
            </p>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  whileHover={{ scale: 1.04, background: 'var(--bg-card-hover)' }}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius)',
                    padding: '28px 20px',
                    textAlign: 'center',
                    transition: 'all 0.2s',
                  }}
                >
                  <div style={{
                    fontSize: '2.2rem',
                    fontWeight: 900,
                    fontFamily: 'var(--mono)',
                    background: 'linear-gradient(135deg, var(--cyan), var(--purple))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    marginBottom: 8,
                  }}>
                    {s.value}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: 1.4 }}>
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Location & Status */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              style={{
                marginTop: 20,
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                padding: '20px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: '#22c55e',
                  boxShadow: '0 0 8px #22c55e',
                }} />
                <span style={{ color: 'var(--text-dim)', fontSize: '0.88rem', fontFamily: 'var(--mono)' }}>
                  Available for opportunities
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>📍</span>
                <span style={{ color: 'var(--text-dim)', fontSize: '0.88rem' }}>Hyderabad, India</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
