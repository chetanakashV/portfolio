import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '32px 24px',
      textAlign: 'center',
    }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p style={{
          fontFamily: 'var(--mono)',
          color: 'var(--text-muted)',
          fontSize: '0.8rem',
          lineHeight: 2,
        }}>
          Designed & built by{' '}
          <span style={{ color: 'var(--cyan)' }}>Chetan Akash Vankadara</span>
          <br />
          <span style={{ color: 'var(--border)', fontSize: '0.7rem' }}>
            React · Three.js · Framer Motion
          </span>
        </p>
      </motion.div>
    </footer>
  )
}
