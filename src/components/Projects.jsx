import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const projects = [
  {
    name: 'FairPay',
    subtitle: 'Functional Clone of SplitWise',
    description:
      'A full-featured expense management app with real-time WebSocket updates, OTP login, and Google reCAPTCHA security. Boosted responsiveness by 30% and reduced load time under 200ms.',
    tech: ['ReactJS', 'Spring Boot', 'MongoDB', 'WebSockets'],
    highlights: [
      '99.9% bot traffic blocked via reCAPTCHA',
      'Passwordless OTP login — 80% faster recovery',
      'Real-time updates via WebSockets',
      'Sub-200ms load time',
    ],
    link: 'https://fairpay.onrender.com',
    period: 'Jun 2024 – Jul 2024',
    color: '#00d4ff',
  },
  {
    name: 'Serverless Chat Platform',
    subtitle: 'Real-time Chat with Video Calls',
    description:
      'A scalable serverless chat platform supporting 1,000+ concurrent users with pub/sub messaging, audio/video calls, and push notifications.',
    tech: ['ReactJS', 'AWS Lambda', 'DynamoDB', 'ElastiCache', 'WebRTC', 'Firebase'],
    highlights: [
      '1,000+ concurrent users supported',
      '25% faster message delivery',
      'Audio/video via WebRTC',
      'AWS Cognito auth & RBAC',
    ],
    link: null,
    period: 'Jan 2024 – Jun 2024',
    color: '#7b2fff',
  },
]

export default function Projects() {
  const [ref, inView] = useInView(0.1)

  return (
    <section
      id="projects"
      style={{
        padding: '100px 0',
        background: 'linear-gradient(180deg, transparent, rgba(123,47,255,0.025) 50%, transparent)',
      }}
    >
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">things I've built</p>
          <h2 className="section-title">Projects</h2>
          <div className="section-divider" />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(460px, 1fr))', gap: 24 }}>
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -6, boxShadow: `0 20px 60px ${p.color}18` }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 16,
                padding: '36px',
                transition: 'all 0.3s',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Glow accent */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 2,
                background: `linear-gradient(90deg, transparent, ${p.color}, transparent)`,
              }} />

              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                    <div style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      background: `${p.color}18`,
                      border: `1px solid ${p.color}40`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1rem',
                    }}>
                      {i === 0 ? '💸' : '💬'}
                    </div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>{p.name}</h3>
                  </div>
                  <p style={{ color: p.color, fontSize: '0.82rem', fontFamily: 'var(--mono)' }}>
                    {p.subtitle}
                  </p>
                </div>
                {p.link && (
                  <motion.a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, color: p.color }}
                    style={{
                      color: 'var(--text-muted)',
                      fontSize: '1.2rem',
                      transition: 'all 0.2s',
                    }}
                    title="View live"
                  >
                    ↗
                  </motion.a>
                )}
              </div>

              <p style={{ color: 'var(--text-dim)', fontSize: '0.93rem', lineHeight: 1.75, marginBottom: 24 }}>
                {p.description}
              </p>

              {/* Highlights */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
                {p.highlights.map(h => (
                  <div key={h} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span style={{ color: p.color, fontSize: '0.7rem' }}>✦</span>
                    <span style={{ color: 'var(--text-dim)', fontSize: '0.87rem' }}>{h}</span>
                  </div>
                ))}
              </div>

              {/* Tech stack */}
              <div style={{ marginTop: 'auto', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {p.tech.map(t => (
                  <span
                    key={t}
                    style={{
                      padding: '4px 10px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: 4,
                      fontSize: '0.78rem',
                      color: 'var(--text-muted)',
                      fontFamily: 'var(--mono)',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Period */}
              <div style={{
                marginTop: 16,
                fontFamily: 'var(--mono)',
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
              }}>
                {p.period}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
