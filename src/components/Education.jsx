import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

export default function Education() {
  const [ref, inView] = useInView(0.15)

  return (
    <section id="education" style={{ padding: '80px 0' }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">academic background</p>
          <h2 className="section-title">Education</h2>
          <div className="section-divider" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.6 }}
          whileHover={{ borderColor: 'var(--cyan)', boxShadow: '0 0 24px rgba(0,212,255,0.1)' }}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            padding: '40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 24,
            transition: 'all 0.3s',
            maxWidth: 720,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
              <div style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                background: 'rgba(0,212,255,0.12)',
                border: '1px solid rgba(0,212,255,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.3rem',
              }}>
                🎓
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: 2 }}>
                  BITS Pilani, Hyderabad Campus
                </h3>
                <p style={{ color: 'var(--cyan)', fontSize: '0.9rem', fontWeight: 500 }}>
                  B.E. (Hons.) Computer Science
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginBottom: 16 }}>
              <span style={{ color: 'var(--text-dim)', fontSize: '0.88rem' }}>📍 Hyderabad, India</span>
              <span style={{ color: 'var(--text-dim)', fontSize: '0.88rem' }}>📅 Nov 2020 – Jun 2024</span>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontFamily: 'var(--mono)' }}>
              Courses: Data Structures & Algorithms · OOP · Database Systems · Operating Systems · Computer Networks
            </p>
          </div>

          <div style={{
            background: 'rgba(0,212,255,0.08)',
            border: '1px solid rgba(0,212,255,0.25)',
            borderRadius: 10,
            padding: '16px 24px',
            textAlign: 'center',
          }}>
            <div style={{
              fontSize: '2rem',
              fontWeight: 900,
              fontFamily: 'var(--mono)',
              color: 'var(--cyan)',
              lineHeight: 1,
              marginBottom: 4,
            }}>
              7.65
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', fontFamily: 'var(--mono)' }}>
              GPA / 10.0
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
