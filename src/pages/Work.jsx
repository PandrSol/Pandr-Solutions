import { motion } from 'framer-motion'
import Aurora from '../components/Aurora'
import MagneticLink from '../components/MagneticLink'
import RevealText from '../components/RevealText'
import { ClientShowcase } from '../components/ClientList'
import { useSEO } from '../hooks/useSEO'

export default function Work() {
  useSEO({
    title: 'Selected Work — Pandr Solutions',
    description: 'Our clients across the US, India and the UAE. Restaurants, tech companies, and community organizations, and what we do for each.',
    path: '/work',
  })
  return (
    <main style={{ background: 'var(--bg)', color: 'var(--text)' }}>

      {/* HERO */}
      <section style={{
        position: 'relative', overflow: 'hidden',
        paddingTop: '8rem', paddingBottom: '2rem',
      }}>
        <Aurora intensity={0.7} color="#5B7CFF" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            className="eyebrow" style={{ marginBottom: '1.25rem' }}>
            Selected Work · 2024 — 2026
          </motion.p>
          <RevealText as="h1" className="display" style={{
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            marginBottom: '1.25rem',
          }}>
            Real businesses. Real outcomes.
          </RevealText>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{
              maxWidth: '640px', color: 'var(--muted-2)',
              fontSize: 'clamp(1rem, 1.3vw, 1.15rem)', lineHeight: 1.7,
            }}
          >
            Restaurants, tech companies, and community organizations
            across three countries, and exactly what we do for each of them.
          </motion.p>
        </div>
      </section>

      {/* CLIENTS */}
      <section style={{ padding: '0 0 clamp(3rem, 6vw, 5rem)' }}>
        <div className="container">
          <ClientShowcase />
        </div>
      </section>

      {/* STATS BAND */}
      <section style={{
        background: 'var(--lime)', color: '#000',
        padding: 'clamp(3rem, 6vw, 5rem) 0',
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '2rem', alignItems: 'flex-end',
          }}>
            <RevealText as="h2" className="display" style={{
              fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
              maxWidth: '18ch',
            }}>
              The pattern behind every project we ship.
            </RevealText>
            {[
              { m: 'Weekly', l: 'Shipping cadence, no exceptions' },
              { m: 'Direct', l: 'Access to the person doing the work' },
              { m: 'Honest', l: 'Numbers, not vanity dashboards' },
            ].map(s => (
              <div key={s.l}>
                <p className="display" style={{ fontSize: '1.75rem', marginBottom: '0.35rem' }}>{s.m}</p>
                <p style={{ fontSize: '0.9rem', opacity: 0.75 }}>{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: '720px' }}>
          <RevealText as="h2" className="display" style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            marginBottom: '2rem',
          }}>
            Want to be our next client?
          </RevealText>
          <p style={{ color: 'var(--muted-2)', fontSize: '1.05rem', marginBottom: '2rem' }}>
            We take on a small number of new clients each quarter. Tell us about your business.
          </p>
          <MagneticLink to="/contact" className="btn-primary">
            Start the conversation <span>→</span>
          </MagneticLink>
        </div>
      </section>
    </main>
  )
}
