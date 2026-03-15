import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const skillGroups = [
  {
    label: 'Languages',
    color: '#00d4ff',
    skills: ['C++', 'Java', 'SQL', 'JavaScript'],
  },
  {
    label: 'Frontend',
    color: '#7b2fff',
    skills: ['ReactJS', 'HTML5', 'CSS3'],
  },
  {
    label: 'Backend',
    color: '#00d4ff',
    skills: ['Node.js', 'Spring Boot', 'Express.js'],
  },
  {
    label: 'Databases & Tools',
    color: '#7b2fff',
    skills: ['MongoDB', 'Sequelize', 'WebSockets', 'WebRTC', 'Kafka'],
  },
  {
    label: 'Cloud & DevOps',
    color: '#00d4ff',
    skills: ['AWS Lambda', 'AWS DynamoDB', 'AWS ElastiCache', 'AWS EC2', 'Firebase'],
  },
  {
    label: 'Architecture',
    color: '#7b2fff',
    skills: ['Microservices', 'REST APIs', 'Pub/Sub', 'Serverless', 'Auto-scaling'],
  },
]

export default function Skills() {
  const [ref, inView] = useInView(0.1)

  return (
    <section
      id="skills"
      style={{
        padding: '100px 0',
        background: 'linear-gradient(180deg, transparent, rgba(0,212,255,0.02) 50%, transparent)',
      }}
    >
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">what i work with</p>
          <h2 className="section-title">Technical Skills</h2>
          <div className="section-divider" />
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: gi * 0.08, duration: 0.5 }}
              whileHover={{ borderColor: group.color, boxShadow: `0 0 20px ${group.color}18` }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                padding: '28px',
                transition: 'all 0.3s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <div style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: group.color,
                  boxShadow: `0 0 8px ${group.color}`,
                }} />
                <span style={{
                  fontFamily: 'var(--mono)',
                  fontSize: '0.82rem',
                  color: group.color,
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                }}>
                  {group.label}
                </span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {group.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: gi * 0.08 + si * 0.05 + 0.2 }}
                    whileHover={{
                      background: `${group.color}22`,
                      borderColor: group.color,
                      color: group.color,
                      scale: 1.05,
                    }}
                    style={{
                      padding: '6px 14px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: 6,
                      fontSize: '0.85rem',
                      color: 'var(--text-dim)',
                      fontFamily: 'var(--mono)',
                      cursor: 'default',
                      transition: 'all 0.2s',
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
