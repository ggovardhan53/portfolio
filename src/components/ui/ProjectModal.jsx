import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, FileText, Layers, Orbit, X, ZoomIn } from 'lucide-react';

export default function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  onInspectArtifact,
  onOpenImage,
}) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '1.25rem',
          }}
        >
          <div>
            <div className="section-kicker" style={{ marginBottom: '0.4rem' }}>
              <span>CASE STUDY {project.index}</span>
              <span style={{ opacity: 0.4 }}>·</span>
              <span>{project.year}</span>
              <span style={{ opacity: 0.4 }}>·</span>
              <span>{project.client}</span>
            </div>
            <h3
              id="modal-project-title"
              className="font-serif-editorial"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.6rem)', fontWeight: 600, lineHeight: 1.05 }}
            >
              {project.title}
            </h3>
            <p
              style={{
                marginTop: '0.35rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                letterSpacing: '0.1em',
                color: 'var(--text-champagne)',
              }}
            >
              {project.category}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="btn-obsidian"
            style={{ padding: '0.6rem', borderRadius: '999px' }}
          >
            <X size={18} />
          </button>
        </div>

        <p
          style={{
            fontSize: '1rem',
            lineHeight: 1.65,
            color: 'var(--text-ivory)',
            marginBottom: '1.35rem',
          }}
        >
          {project.summary}
        </p>

        {/* Project Media Strip (when real files exist) */}
        {project.gallery && project.gallery.length > 0 && (
          <div style={{ marginBottom: '1.4rem' }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.66rem',
                letterSpacing: '0.16em',
                color: 'var(--gold-primary)',
                marginBottom: '0.65rem',
              }}
            >
              PROJECT ARTIFACTS & VISUALS (CLICK TO ENLARGE)
            </div>
            <div className="modal-gallery-grid">
              {project.gallery.map((item) => (
                <button
                  key={item.src + item.title}
                  type="button"
                  onClick={() => onOpenImage && onOpenImage(item)}
                  className="modal-gallery-item"
                >
                  <img src={item.src} alt={item.title} loading="lazy" />
                  <span className="modal-gallery-badge">
                    <ZoomIn size={12} />
                    <span>{item.title}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Challenge & Execution */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.1rem',
            marginBottom: '1.35rem',
          }}
        >
          <div
            style={{
              padding: '1.15rem',
              borderRadius: '1rem',
              background: 'rgba(255, 255, 255, 0.025)',
              border: '2px solid rgba(212, 175, 55, 0.18)',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.16em',
                color: 'var(--gold-bright)',
                marginBottom: '0.45rem',
              }}
            >
              01 // THE CHALLENGE
            </div>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.6, color: 'var(--text-champagne)' }}>
              {project.challenge}
            </p>
          </div>

          <div
            style={{
              padding: '1.15rem',
              borderRadius: '1rem',
              background: 'rgba(255, 255, 255, 0.025)',
              border: '2px solid rgba(212, 175, 55, 0.18)',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.16em',
                color: 'var(--gold-bright)',
                marginBottom: '0.45rem',
              }}
            >
              02 // TECHNICAL EXECUTION
            </div>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.6, color: 'var(--text-champagne)' }}>
              {project.execution}
            </p>
          </div>
        </div>

        {/* Technical Specs Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '0.9rem',
            padding: '1rem 1.2rem',
            borderRadius: '1rem',
            background: 'rgba(6, 6, 8, 0.72)',
            border: '2px solid rgba(212, 175, 55, 0.22)',
            marginBottom: '1.25rem',
          }}
        >
          {Object.entries(project.specs).map(([key, val]) => (
            <div key={key}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.62rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--text-dim)',
                }}
              >
                {key}
              </div>
              <div
                style={{
                  marginTop: '0.2rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--text-ivory)',
                }}
              >
                {val}
              </div>
            </div>
          ))}
        </div>

        {/* Tools + Footer Navigation */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            paddingTop: '1rem',
            borderTop: '1px solid rgba(212, 175, 55, 0.16)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
            <Layers size={14} color="#d4af37" />
            {project.tools.map((tool) => (
              <span key={tool} className="tool-chip">
                {tool}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
            {project.reportUrl && (
              <a
                href={project.reportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-obsidian"
                style={{ padding: '0.62rem 1rem', fontSize: '0.68rem', textDecoration: 'none' }}
              >
                <FileText size={14} />
                <span>Report PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => onInspectArtifact(project.sculptureType)}
              className="btn-gold"
              style={{ padding: '0.65rem 1.2rem', fontSize: '0.7rem' }}
            >
              <Orbit size={14} />
              <span>Inspect 3D Artifact</span>
            </button>
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project"
              className="btn-obsidian"
              style={{ padding: '0.65rem 0.9rem' }}
            >
              <ArrowLeft size={15} />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project"
              className="btn-obsidian"
              style={{ padding: '0.65rem 0.9rem' }}
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
