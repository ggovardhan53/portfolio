import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';

const NAV_ITEMS = [
  { id: 'works', label: 'Projects' },
  { id: 'pipeline', label: 'Skills' },
  { id: 'studio', label: 'Patents' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection }) {
  const { brand } = PORTFOLIO_DATA;

  return (
    <header className="studio-nav">
      <div className="studio-nav-inner">
        <a
          href="#hero"
          className="interactive flex items-center gap-3"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.85rem',
            textDecoration: 'none',
            color: 'var(--text-ivory)',
          }}
        >
          <span
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              display: 'grid',
              placeItems: 'center',
              background: 'rgba(14, 14, 18, 0.85)',
              border: '2px solid rgba(212, 175, 55, 0.45)',
              fontFamily: 'var(--font-serif)',
              fontWeight: 600,
              fontSize: '1.05rem',
              color: 'var(--gold-bright)',
              boxShadow: '0 0 24px rgba(212, 175, 55, 0.14)',
            }}
          >
            {brand.monogram}
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15, whiteSpace: 'nowrap' }}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '0.85rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              {brand.name}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.64rem',
                letterSpacing: '0.14em',
                color: 'var(--text-champagne)',
              }}
            >
              {brand.studioName}
            </span>
          </div>
        </a>

        <nav className="interactive">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className="interactive"
          style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}
        >
          <div
            className="nav-availability"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.42rem 0.85rem',
              borderRadius: '999px',
              background: 'rgba(12, 12, 16, 0.72)',
              border: '2px solid rgba(212, 175, 55, 0.26)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.66rem',
              letterSpacing: '0.1em',
              color: 'var(--text-champagne)',
              whiteSpace: 'nowrap',
            }}
          >
            <span className="status-dot" />
            <span>{brand.availability}</span>
          </div>

          <a
            href="#contact"
            className="btn-gold"
            style={{ padding: '0.58rem 1.15rem', fontSize: '0.7rem', textDecoration: 'none' }}
          >
            <span>Connect</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}
