import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const contactLinks = [
  {
    label: 'Email',
    value: 'chetanakashv@gmail.com',
    href: 'mailto:chetanakashv@gmail.com',
    icon: '✉',
    color: '#00d4ff',
  },
  {
    label: 'LinkedIn',
    value: 'chetan-akash-vankadara',
    href: 'https://linkedin.com/in/chetan-akash-vankadara',
    icon: 'in',
    color: '#7b2fff',
  },
  {
    label: 'Phone',
    value: '+91 8143229101',
    href: 'tel:+918143229101',
    icon: '☏',
    color: '#00d4ff',
  },
]

export default function Contact() {
  const [ref, inView] = useInView(0.15)

  return (
    <section id="contact" style={{ padding: '100px 0 120px' }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">get in touch</p>
          <h2 className="section-title">Contact</h2>
          <div className="section-divider" />
        </motion.div>

        <div style={{ maxWidth: 640 }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            style={{
              color: 'var(--text-dim)',
              fontSize: '1.1rem',
              lineHeight: 1.8,
              marginBottom: 48,
            }}
          >
            Whether it's an exciting opportunity, a collaboration, or just a tech conversation —
            my inbox is always open. I'm currently{' '}
            <span style={{ color: '#22c55e', fontWeight: 600 }}>available</span> for new roles
            and interesting projects.
          </motion.p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {contactLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.5 }}
                whileHover={{
                  borderColor: link.color,
                  boxShadow: `0 0 20px ${link.color}20`,
                  x: 6,
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  padding: '20px 28px',
                  transition: 'all 0.25s',
                  cursor: 'pointer',
                }}
              >
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  background: `${link.color}14`,
                  border: `1px solid ${link.color}40`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: link.icon === 'in' ? '0.8rem' : '1.1rem',
                  fontFamily: link.icon === 'in' ? 'var(--mono)' : undefined,
                  fontWeight: link.icon === 'in' ? 700 : undefined,
                  color: link.color,
                  flexShrink: 0,
                }}>
                  {link.icon}
                </div>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontFamily: 'var(--mono)', marginBottom: 2 }}>
                    {link.label}
                  </div>
                  <div style={{ color: 'var(--text)', fontSize: '0.95rem', fontWeight: 500 }}>
                    {link.value}
                  </div>
                </div>
                <div style={{ marginLeft: 'auto', color: link.color, opacity: 0.6, fontSize: '1.1rem' }}>→</div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
