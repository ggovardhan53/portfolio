import { Eye, Orbit, RotateCcw } from 'lucide-react';

const RENDER_MODES = [
  { id: 'beauty', label: 'Beauty PBR' },
  { id: 'clay', label: 'Clay' },
  { id: 'wireframe', label: 'Wire' },
];

const SCULPTURE_LABELS = {
  monolith: 'ASTROLABE_00',
  chronos: 'AI_HELMET_01',
  aether: 'EMOTISWARM_02',
  solis: 'DESIGN_03',
  nocturne: 'PATENT_04',
};

const SECTION_TITLES = {
  hero: '01 / PROFILE',
  works: '02 / PROJECTS & PATENTS',
  pipeline: '03 / SKILLS & STACK',
  studio: '04 / PATENTS & EDU',
  contact: '05 / CONTACT',
};

export default function LookdevHud({
  renderMode,
  onChangeRenderMode,
  inspectMode,
  onToggleInspectMode,
  activeSection,
  activeSculpture,
  onResetSculpture,
}) {
  return (
    <div className="lookdev-hud">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
        <div
          className="hud-pill-group"
          style={{ whiteSpace: 'nowrap' }}
          role="group"
          aria-label="Lookdev Viewport Shader Mode"
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0 0.5rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.63rem',
              letterSpacing: '0.1em',
              color: 'var(--gold-primary)',
            }}
          >
            <Eye size={13} />
            LOOKDEV
          </span>
          {RENDER_MODES.map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => onChangeRenderMode(mode.id)}
              className={`hud-pill-btn ${renderMode === mode.id ? 'active' : ''}`}
              style={{ whiteSpace: 'nowrap', padding: '0.42rem 0.75rem' }}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onToggleInspectMode}
          className="hud-pill-group"
          style={{
            padding: '0.48rem 0.85rem',
            cursor: 'pointer',
            color: inspectMode ? '#060608' : 'var(--text-ivory)',
            background: inspectMode
              ? 'linear-gradient(135deg, #f3d37a, #d4af37)'
              : 'rgba(8, 8, 12, 0.82)',
            borderColor: inspectMode ? 'transparent' : 'var(--border-subtle)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.1em',
            fontWeight: inspectMode ? 600 : 400,
            whiteSpace: 'nowrap',
          }}
        >
          <Orbit size={14} />
          <span>{inspectMode ? 'EXIT 3D INSPECT' : 'INSPECT 3D'}</span>
        </button>

        {activeSculpture !== 'monolith' && (
          <button
            type="button"
            onClick={onResetSculpture}
            className="hud-pill-group"
            title="Reset to Hero Astrolabe"
            style={{
              padding: '0.48rem 0.8rem',
              cursor: 'pointer',
              color: 'var(--gold-bright)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.64rem',
              letterSpacing: '0.08em',
              whiteSpace: 'nowrap',
            }}
          >
            <RotateCcw size={13} />
            <span>ASTROLABE</span>
          </button>
        )}
      </div>

      <div
        className="hud-pill-group"
        style={{
          padding: '0.48rem 0.9rem',
          gap: '0.75rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.65rem',
          letterSpacing: '0.1em',
          color: 'var(--text-champagne)',
          whiteSpace: 'nowrap',
        }}
      >
        <span style={{ color: 'var(--gold-bright)' }}>
          {SECTION_TITLES[activeSection] || '01 / PROFILE'}
        </span>
        <span style={{ opacity: 0.35 }}>|</span>
        <span>{SCULPTURE_LABELS[activeSculpture] || 'ASTROLABE_00'}</span>
      </div>
    </div>
  );
}
