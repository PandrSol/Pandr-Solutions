import { useId, useState } from 'react'
import RevealText from './RevealText'
import TiltCard from './TiltCard'

const clients = [
  {
    name: 'Maharaja Indian Cuisine',
    since: 2024,
    stats: [{ value: '+64%', label: 'Google Business views in 90 days' }, { value: '4.8', label: 'average across 180+ new reviews' }],
    built: [
      'Google Business Profile rebuilt, with weekly posts',
      'Monthly Instagram Reels calendar',
      'A better way to collect customer reviews',
    ],
    location: 'Nebraska, USA',
    services: ['Social Media', 'Local SEO', 'Content'],
    review: {
      text: 'Pandr Solutions significantly improved our local online presence and customer engagement…',
      by: 'Banudevi, Co-owner',
    },
  },
  {
    name: 'Eaters Stop',
    since: 2026,
    stats: [{ value: '7+', label: 'locations under one brand' }],
    built: [
      'New website with menus, outlets and catering enquiries',
      'Content, strategy and branding',
    ],
    location: 'Vizag, India',
    services: ['Website', 'Content', 'Strategy', 'Branding'],
    review: {
      text: 'Pandr is a young team with real energy and a professional approach. We only started recently, and their work is already helping us grow.',
      by: 'Srinivas, Owner',
    },
  },
  {
    name: 'Hyderabad House',
    since: 2025,
    stats: [],
    built: [
      'Ongoing social media content',
      'Restaurant website with menu and blog',
      'Branding for the restaurant',
    ],
    location: 'Omaha, USA',
    services: ['Social Media', 'Website', 'Branding'],
    review: {
      text: 'Compared to other agencies, this team really puts in the work. They bring unique ideas to our promotion, content and branding.',
      by: 'Geeta, Co-owner',
    },
  },
  {
    name: 'Bojan Bliss',
    since: 2026,
    stats: [],
    built: [
      'Content and design for the restaurant',
      'SEO to help customers find them',
      'Ongoing consultation',
    ],
    location: 'Atlanta, Georgia',
    services: ['Content', 'Design', 'Consultation', 'SEO'],
    review: {
      text: 'They respond quickly to every request and always deliver on time. We appreciate the quality even more when we see what other Atlanta restaurants put out.',
      by: 'Gowri, Co-owner',
    },
  },
  {
    name: 'Hindu Temple',
    since: 2024,
    stats: [{ value: '100+', label: 'volunteer hours saved' }, { value: '0', label: 'ballot disputes since launch' }],
    built: [
      'Secure online voting for board elections',
      'Eligibility checks and digital ballots',
      'Automated tallying with audit logs',
    ],
    location: 'Omaha, USA',
    services: ['Custom Voting Software', 'Automation'],
    review: {
      text: 'Working with Pandr has been a game-changer for our temple committee.',
      by: 'Sundar Murthy, President',
    },
  },
  {
    name: 'Firefinch Technologies',
    since: 2025,
    stats: [{ value: '8', label: 'pages designed and shipped' }, { value: '<2s', label: 'to first paint on mobile' }],
    built: [
      'New wordmark, type, colours and voice',
      'Full product marketing website',
    ],
    location: 'Dubai, UAE',
    services: ['Brand Identity', 'Web Design'],
    review: {
      text: 'Their professionalism and innovative approach translated our vision into a design that aligns perfectly with our brand.',
      by: 'Kishore Thota, CEO',
    },
  },
  {
    name: 'VLR Technologies',
    since: 2026,
    stats: [{ value: '<3 days', label: 'to deliver the website' }],
    built: [
      'New branding',
      'Website covering all eight of their services',
    ],
    location: 'Dallas, USA',
    services: ['Brand Identity', 'Website'],
    review: {
      text: 'They quickly created new branding that matched our ideas, then built our website to our requirements in less than three days.',
      by: 'Hemant Kumar, VLR Technologies',
    },
  },
  {
    name: "Nisha's Dance School",
    since: 2025,
    stats: [],
    built: [
      'Ads to drive online ticket bookings',
      'Social media content to promote the event',
      'Flyers and all the printed material',
    ],
    location: 'Omaha, USA',
    services: ['Event Promotion', 'Paid Ads', 'Social Media', 'Print Design'],
    review: {
      text: 'Pandr turned our first-ever event into a success. They were there whenever we needed them, and their ideas made a real difference.',
      by: "Nisha, Nisha's Dance School",
    },
  },
]

function Place({ children }) {
  return <span className="client-place">{children}</span>
}

export function ClientGrid() {
  return (
    <div className="client-grid">
      {clients.map(c => (
        <TiltCard key={c.name} maxTilt={4} className="client-card" style={{
          background: 'var(--surface-2)',
          border: '1px solid var(--border)',
          borderRadius: '12px',
        }}>
          <h3 className="display" style={{ fontSize: '1.05rem', marginBottom: '0.6rem' }}>{c.name} <Place>{c.location}</Place></h3>
          <p style={{ color: 'var(--muted-2)', fontSize: '0.8rem', lineHeight: 1.45 }}>{c.services.join(' · ')}</p>
        </TiltCard>
      ))}
      <style>{`
        .client-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.85rem; }
        .client-card { padding: 1.1rem; }
        .client-card .client-place { color: #5e5e5e; font-family: var(--font-body); font-size: 0.72rem; font-weight: 400; letter-spacing: 0; white-space: nowrap; }
        @media (max-width: 960px) {
          .client-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.6rem; }
        }
        @media (max-width: 480px) {
          .client-card { padding: 0.85rem; }
        }
      `}</style>
    </div>
  )
}

function Services({ items }) {
  return (
    <div className="client-tags">
      {items.map(s => <span key={s}>{s}</span>)}
    </div>
  )
}

function Review({ review }) {
  return (
    <blockquote className="client-review">
      <p className="display">“{review.text}”</p>
      <footer>{review.by}</footer>
    </blockquote>
  )
}

function Work({ client }) {
  return (
    <>
      {client.stats.length > 0 && (
        <div className="client-stats">
          {client.stats.map(s => (
            <div key={s.label}>
              <p className="display">{s.value}</p>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      )}
      <ul className="client-built">
        {client.built.map(b => <li key={b}>{b}</li>)}
      </ul>
    </>
  )
}

function DesktopShowcase() {
  const [active, setActive] = useState(0)
  const client = clients[active]
  return (
    <div className="showcase">
      <ul className="showcase-list">
        {clients.map((c, i) => (
          <li key={c.name}>
            <button
              type="button"
              aria-pressed={i === active}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className="display showcase-name">{c.name} <Place>{c.location}</Place></span>
              <span className="showcase-year">Since {c.since}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="showcase-panel" aria-live="polite">
        <div key={active} className="showcase-fade">
          <Services items={client.services} />
          <Review review={client.review} />
          <div className="showcase-work"><Work client={client} /></div>
        </div>
      </div>
    </div>
  )
}

function MobileCard({ client }) {
  const [open, setOpen] = useState(false)
  const workId = useId()
  return (
    <article className="stack-card">
      <div className="stack-head">
        <h3 className="display">{client.name}</h3>
        <span className="stack-year">Since {client.since}</span>
      </div>
      <Place>{client.location}</Place>
      <Services items={client.services} />
      <Review review={client.review} />
      <div id={workId} className={open ? 'stack-work is-open' : 'stack-work'}>
        <div><div className="stack-work-inner"><Work client={client} /></div></div>
      </div>
      <button
        type="button"
        className="stack-more"
        aria-expanded={open}
        aria-controls={workId}
        aria-label={`${open ? 'View less' : 'View more'} about ${client.name}`}
        onClick={() => setOpen(o => !o)}
      >
        {open ? 'View less' : 'View more'}
        <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
    </article>
  )
}

function MobileStack() {
  return (
    <div className="stack">
      {clients.map(c => <MobileCard key={c.name} client={c} />)}
    </div>
  )
}

export function ClientShowcase() {
  return (
    <>
      <DesktopShowcase />
      <MobileStack />
      <style>{`
        .client-place { color: #5e5e5e; font-family: var(--font-body); font-size: 0.8rem; font-weight: 400; letter-spacing: 0; white-space: nowrap; }
        .client-tags { display: flex; flex-wrap: wrap; gap: 0.4rem; }
        .client-tags span {
          padding: 0.3rem 0.7rem; border-radius: 999px; font-size: 0.75rem;
          color: var(--lime); background: rgba(196,255,61,0.08); border: 1px solid rgba(196,255,61,0.22);
        }
        .client-review { margin: 1.4rem 0 0; }
        .client-review p { font-size: clamp(1.15rem, 2vw, 1.55rem); line-height: 1.35; font-weight: 400; }
        .client-review footer { color: var(--muted-2); font-size: 0.85rem; margin-top: 0.75rem; }
        .client-stats { display: flex; gap: 1.75rem; margin-bottom: 1rem; }
        .client-stats .display { font-size: 1.6rem; color: var(--lime); line-height: 1.1; }
        .client-stats p:last-child { color: var(--muted-2); font-size: 0.78rem; margin-top: 0.25rem; }
        .client-built { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.4rem; }
        .client-built li { color: var(--muted-2); font-size: 0.86rem; line-height: 1.45; padding-left: 1.1rem; position: relative; }
        .client-built li::before { content: '→'; position: absolute; left: 0; color: var(--lime); font-size: 0.78rem; }

        .showcase { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: clamp(1.5rem, 4vw, 4rem); }
        .showcase-list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--border); display: grid; }
        .showcase-list li { border-bottom: 1px solid var(--border); display: grid; }
        .showcase-list button {
          display: flex; align-items: center; justify-content: space-between; gap: 1rem;
          padding: 0.85rem 0; background: none; border: 0; color: var(--muted); text-align: left; font: inherit; cursor: pointer;
          transition: color 0.2s ease, padding-left 0.2s ease;
        }
        .showcase-list button[aria-pressed="true"] { color: var(--lime); padding-left: 0.75rem; }
        .showcase-list button:focus-visible { outline: 2px solid var(--lime); outline-offset: -2px; }
        .showcase-name { font-size: clamp(1.1rem, 2vw, 1.5rem); }
        .showcase-year { font-size: 0.8rem; white-space: nowrap; }
        .showcase-panel {
          background: var(--surface-2); border: 1px solid var(--border); border-radius: 18px;
          padding: clamp(1.5rem, 2.5vw, 2.25rem); min-height: 510px;
        }
        .showcase-fade { height: 100%; display: flex; flex-direction: column; animation: showcase-in 0.3s ease; }
        .showcase-work { margin-top: auto; padding-top: 1.5rem; }
        @keyframes showcase-in { from { opacity: 0; transform: translateY(6px); } }

        .stack { display: none; }
        @media (max-width: 760px) {
          .showcase { display: none; }
          .stack { display: grid; gap: 0.75rem; }
          .stack-card {
            padding: 1.1rem 1.1rem 0.35rem; border-radius: 18px; border: 1px solid var(--border);
            background: radial-gradient(90% 80% at 100% 0%, rgba(196,255,61,0.09), transparent 60%), var(--surface-2);
          }
          .stack-head { display: flex; align-items: baseline; justify-content: space-between; gap: 0.75rem; }
          .stack-head h3 { font-size: 1.3rem; line-height: 1.2; }
          .stack-year { color: var(--lime); font-size: 0.75rem; font-weight: 600; white-space: nowrap; }
          .stack .client-tags { gap: 0.35rem; margin-top: 0.7rem; }
          .stack .client-tags span { padding: 0.2rem 0.6rem; font-size: 0.72rem; }
          .stack .client-review { margin-top: 0.85rem; }
          .stack .client-review p { font-size: 1rem; line-height: 1.4; }
          .stack .client-review footer { font-size: 0.78rem; margin-top: 0.4rem; }
          .stack-work { display: grid; grid-template-rows: 0fr; visibility: hidden; transition: grid-template-rows 0.3s ease, visibility 0.3s; }
          .stack-work.is-open { grid-template-rows: 1fr; visibility: visible; }
          .stack-work > div { overflow: hidden; min-height: 0; }
          .stack-work-inner { margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border); }
          .stack-more {
            width: 100%; min-height: 44px; margin-top: 0.25rem; padding: 0;
            display: flex; align-items: center; justify-content: space-between;
            background: none; border: 0; color: var(--white); font: inherit; font-size: 0.85rem; font-weight: 600;
          }
          .stack-more span { color: var(--lime); font-size: 1.3rem; font-weight: 400; }
        }
        @media (prefers-reduced-motion: reduce) { .showcase-fade { animation: none; } .stack-work { transition: none; } }
      `}</style>
    </>
  )
}

export default function ClientList() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow" style={{ marginBottom: '1rem' }}>Our clients</p>
        <RevealText
          as="h2"
          className="display"
          style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', marginBottom: '2rem' }}
        >
          Who we work with.
        </RevealText>
        <ClientGrid />
      </div>
    </section>
  )
}
