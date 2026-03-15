import { useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion } from 'framer-motion'
import ParticleField from './ParticleField'
import FloatingSphere from './FloatingSphere'

const roles = ['Full-Stack Engineer', 'Backend Specialist', 'Systems Architect', 'Microservices Developer']

function AnimatedRole({ roles }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % roles.length), 2500)
    return () => clearInterval(id)
  }, [roles.length])

  return (
    <motion.span
      key={index}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      style={{ color: 'var(--text)', minWidth: 260, display: 'inline-block' }}
    >
      {roles[index]}
    </motion.span>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Three.js Canvas Background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
          <ambientLight intensity={0.3} />
          <pointLight position={[5, 5, 5]} intensity={1} color="#00d4ff" />
          <pointLight position={[-5, -5, 3]} intensity={0.8} color="#7b2fff" />
          <ParticleField />
          <FloatingSphere />
        </Canvas>
      </div>

      {/* Gradient overlays */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 20% 50%, rgba(123,47,255,0.12) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(0,212,255,0.08) 0%, transparent 60%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '80px' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              fontFamily: 'var(--mono)',
              color: 'var(--cyan)',
              fontSize: '0.9rem',
              letterSpacing: 3,
              marginBottom: 20,
            }}
          >
            {"// Hello, world! I'm"}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            style={{
              fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
              fontWeight: 900,
              lineHeight: 1.05,
              marginBottom: 16,
              background: 'linear-gradient(135deg, #ffffff 0%, #00d4ff 50%, #7b2fff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Chetan Akash
            <br />
            Vankadara
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{
              fontFamily: 'var(--mono)',
              fontSize: 'clamp(0.95rem, 2.5vw, 1.2rem)',
              color: 'var(--text-dim)',
              marginBottom: 32,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            <span style={{ color: 'var(--purple)' }}>{'{'}</span>
            <AnimatedRole roles={roles} />
            <span style={{ color: 'var(--purple)' }}>{'}'}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            style={{
              maxWidth: 520,
              color: 'var(--text-dim)',
              fontSize: '1.05rem',
              lineHeight: 1.8,
              marginBottom: 48,
            }}
          >
            Full-stack engineer building scalable, high-performance systems used by thousands
            daily. Passionate about backend optimization, real-time communication, and elegant
            microservices architecture.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}
          >
            <motion.button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(0,212,255,0.35)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '14px 32px',
                background: 'linear-gradient(135deg, var(--cyan), var(--purple))',
                border: 'none',
                borderRadius: 8,
                color: '#fff',
                fontFamily: 'var(--mono)',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
                letterSpacing: 1,
              }}
            >
              view work
            </motion.button>
            <motion.button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '14px 32px',
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: 8,
                color: 'var(--text-dim)',
                fontFamily: 'var(--mono)',
                fontSize: '0.9rem',
                cursor: 'pointer',
                letterSpacing: 1,
              }}
            >
              contact me
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          style={{
            position: 'absolute',
            bottom: -60,
            left: '50%',
            transform: 'translateX(-50%)',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: 2 }}>
            scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            style={{ width: 1, height: 36, background: 'linear-gradient(to bottom, var(--cyan), transparent)' }}
          />
        </motion.div>
      </div>
    </section>
  )
}
