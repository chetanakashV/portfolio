import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const experiences = [
  {
    role: 'Software Engineer',
    company: 'Ixigo (Abhibus)',
    location: 'Hyderabad, India',
    period: 'Jul 2024 – Present',
    color: '#00d4ff',
    bullets: [
      'Led migration of backend services from PHP to Node.js, improving system throughput and operational reliability.',
      'Documented system architecture and trained new hires, cutting onboarding time by 30% and improving code quality.',
      'Collaborated with database team to redesign schema, cutting query time by 90% and redundancy by 60–70%.',
      'Implemented Bellman–Ford–based scheduling for overnight bus routes, achieving 90–95% accuracy.',
      'Architected microservices framework with cross-team input, cutting deployment cycles by 40% and maintenance by 30%.',
      'Developed Kafka topic pipeline to populate SERP-facing tables from normalized datasets, enhancing maintainability.',
      'Integrated Kafka with ELB and auto-scaling to handle high-load pulls, cutting heap usage and maintenance costs by 50%.',
    ],
    tags: ['Node.js', 'Kafka', 'Microservices', 'MySQL', 'PHP'],
  },
  {
    role: 'Software Developer Intern',
    company: 'Argen Bright Innovation Labs',
    location: 'Bengaluru, India',
    period: 'Jan 2024 – Jun 2024',
    color: '#7b2fff',
    bullets: [
      'Built a serverless chat platform with ReactJS, AWS Lambda, and DynamoDB, supporting 1,000+ concurrent users.',
      'Integrated WebSockets with a pub/sub model via ElastiCache, cutting message delivery time by 25%.',
      'Developed audio/video calls with WebRTC and push notifications via Firebase Cloud Messaging.',
      'Implemented token-based authentication and role-based access control with AWS Cognito.',
    ],
    tags: ['ReactJS', 'AWS Lambda', 'DynamoDB', 'WebSockets', 'WebRTC'],
  },
]

export default function Experience() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="experience" style={{ padding: '100px 0' }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">where i've worked</p>
          <h2 className="section-title">Experience</h2>
          <div className="section-divider" />
        </motion.div>

        <div style={{ position: 'relative' }}>
          {/* Timeline line */}
          <div style={{
            position: 'absolute',
            left: 20,
            top: 0,
            bottom: 0,
            width: 1,
            background: 'linear-gradient(to bottom, var(--cyan), var(--purple), transparent)',
            opacity: 0.3,
          }} />

          <div style={{ paddingLeft: 60, display: 'flex', flexDirection: 'column', gap: 48 }}>
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                style={{ position: 'relative' }}
              >
                {/* Timeline dot */}
                <div style={{
                  position: 'absolute',
                  left: -48,
                  top: 24,
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  border: `2px solid ${exp.color}`,
                  background: 'var(--bg)',
                  boxShadow: `0 0 12px ${exp.color}60`,
                }} />

                <motion.div
                  whileHover={{ borderColor: exp.color, boxShadow: `0 0 24px ${exp.color}15` }}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius)',
                    padding: '32px',
                    transition: 'all 0.3s',
                  }}
                >
                  {/* Header */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: 8,
                    flexWrap: 'wrap',
                    gap: 8,
                  }}>
                    <div>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 4 }}>
                        {exp.role}
                      </h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span style={{ color: exp.color, fontWeight: 600, fontSize: '0.95rem' }}>
                          {exp.company}
                        </span>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                          · {exp.location}
                        </span>
                      </div>
                    </div>
                    <span style={{
                      fontFamily: 'var(--mono)',
                      fontSize: '0.78rem',
                      color: 'var(--text-muted)',
                      background: 'rgba(255,255,255,0.05)',
                      padding: '5px 12px',
                      borderRadius: 20,
                      border: '1px solid var(--border)',
                      whiteSpace: 'nowrap',
                    }}>
                      {exp.period}
                    </span>
                  </div>

                  {/* Bullets */}
                  <ul style={{ listStyle: 'none', margin: '20px 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {exp.bullets.map((b, bi) => (
                      <motion.li
                        key={bi}
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: i * 0.15 + bi * 0.04 + 0.3 }}
                        style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}
                      >
                        <span style={{ color: exp.color, marginTop: 6, fontSize: '0.6rem', flexShrink: 0 }}>▶</span>
                        <span style={{ color: 'var(--text-dim)', fontSize: '0.93rem', lineHeight: 1.7 }}>{b}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
                    {exp.tags.map(tag => (
                      <span
                        key={tag}
                        style={{
                          padding: '4px 12px',
                          background: `${exp.color}14`,
                          border: `1px solid ${exp.color}40`,
                          borderRadius: 20,
                          fontSize: '0.78rem',
                          color: exp.color,
                          fontFamily: 'var(--mono)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
