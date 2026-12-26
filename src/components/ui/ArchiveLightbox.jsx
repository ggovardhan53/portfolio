import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';

export default function ArchiveLightbox({ item, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      className="modal-backdrop"
      style={{ zIndex: 80 }}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="lightbox-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lightbox-header">
          <div>
            {item.category && (
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.16em',
                  color: 'var(--gold-bright)',
                  textTransform: 'uppercase',
                  marginBottom: '0.25rem',
                }}
              >
                {item.category}
              </div>
            )}
            <h4
              className="font-serif-editorial"
              style={{ fontSize: '1.65rem', fontWeight: 600, lineHeight: 1.1 }}
            >
              {item.title}
            </h4>
            {(item.subtitle || item.caption) && (
              <p
                style={{
                  marginTop: '0.25rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'var(--text-champagne)',
                }}
              >
                {item.subtitle || item.caption}
              </p>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {onPrev && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous image"
                className="btn-obsidian"
                style={{ padding: '0.55rem' }}
              >
                <ArrowLeft size={16} />
              </button>
            )}
            {onNext && (
              <button
                type="button"
                onClick={onNext}
                aria-label="Next image"
                className="btn-obsidian"
                style={{ padding: '0.55rem' }}
              >
                <ArrowRight size={16} />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="btn-obsidian"
              style={{ padding: '0.55rem' }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="lightbox-media-wrap">
          <img src={item.src} alt={item.title} className="lightbox-img" />
        </div>
      </div>
    </div>
  );
}
