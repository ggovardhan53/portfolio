import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Film,
  Image as ImageIcon,
  Layers,
  Mail,
  Orbit,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA } from './data/portfolio';
import SceneCanvas from './components/three/SceneCanvas';
import Navbar from './components/ui/Navbar';
import LookdevHud from './components/ui/LookdevHud';
import ProjectModal from './components/ui/ProjectModal';
import ArchiveLightbox from './components/ui/ArchiveLightbox';

const SECTION_IDS = ['hero', 'works', 'pipeline', 'studio', 'contact'];
const ARCHIVE_CATEGORIES = ['All', 'Hardware & Patent', 'Graphic Design', 'Photo Retouching'];

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [activeSculpture, setActiveSculpture] = useState('monolith');
  const [renderMode, setRenderMode] = useState('wireframe');
  const [inspectMode, setInspectMode] = useState(false);
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(null);
  const [archiveFilter, setArchiveFilter] = useState('All');
  const [lightboxState, setLightboxState] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    scope: 'AI/ML & Computer Vision Engineering',
    brief: '',
  });

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      setScrollProgress(window.scrollY / maxScroll);

      const viewportCenter = window.scrollY + window.innerHeight * 0.42;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (viewportCenter >= top && viewportCenter < bottom) {
          setActiveSection(id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const {
    brand,
    stats,
    projects,
    visualArchive,
    pipeline,
    tools,
    recognition,
    socials,
  } = PORTFOLIO_DATA;
  const selectedProject =
    selectedProjectIdx !== null ? projects[selectedProjectIdx] : null;
  const filteredArchive =
    archiveFilter === 'All'
      ? visualArchive
      : visualArchive.filter((item) => item.category === archiveFilter);
  const activeLightboxItem =
    lightboxState?.items ? lightboxState.items[lightboxState.index] : lightboxState?.item || null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(brand.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setInquirySent(true);
    setTimeout(() => {
      setFormState({
        name: '',
        email: '',
        scope: 'AI/ML & Computer Vision Engineering',
        brief: '',
      });
    }, 300);
  };

  const handleInspectArtifact = (sculptureType) => {
    setActiveSculpture(sculptureType);
    setSelectedProjectIdx(null);
    setInspectMode(true);
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Live 3D Obsidian & Gold WebGL Stage */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: inspectMode ? 22 : 1,
          cursor: inspectMode ? 'grab' : 'default',
        }}
      >
        <SceneCanvas
          scrollProgress={scrollProgress}
          activeSculpture={activeSculpture}
          renderMode={renderMode}
          inspectMode={inspectMode}
        />
      </div>

      {/* Atmospheric Vignette & Subtle Film Grain */}
      <div className="studio-vignette" />
      <div className="film-grain" />

      {/* Fixed Studio Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Interactive Scroll Content Layer */}
      <main
        className="content-layer"
        style={{
          opacity: inspectMode ? 0.08 : 1,
          transition: 'opacity 0.4s ease',
          pointerEvents: inspectMode ? 'none' : undefined,
        }}
      >
        {/* 01 // HERO OVERTURE */}
        <section id="hero" className="section-block" style={{ paddingTop: '6rem' }}>
          <div className="container-studio">
            <div className="hero-grid">
              <div className="interactive">
                <div className="hero-eyebrow">
                  <Sparkles size={14} />
                  <span>{brand.heroEyebrow}</span>
                </div>

                <h1 className="hero-title">
                  {brand.heroTitleLine1}
                  <br />
                  <em className="gold-gradient-text">{brand.heroTitleLine2}</em>
                  <br />
                  {brand.heroTitleLine3}
                </h1>

                <p className="hero-subtitle">{brand.heroSubtitle}</p>

                <div className="hero-cta-row">
                  <a href="#works" className="btn-gold" style={{ textDecoration: 'none' }}>
                    <span>Explore Projects & Patents</span>
                    <ArrowUpRight size={16} />
                  </a>

                  <button
                    type="button"
                    onClick={() => setInspectMode(true)}
                    className="btn-obsidian"
                  >
                    <Orbit size={15} />
                    <span>Orbit 3D Sculpture</span>
                  </button>

                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      letterSpacing: '0.12em',
                      color: 'var(--text-champagne)',
                      marginLeft: '0.35rem',
                    }}
                  >
                    <Film size={14} color="#d4af37" />
                    <span>{brand.reelDuration}</span>
                  </div>
                </div>
              </div>

              <aside className="obsidian-card hero-stats-panel interactive">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingBottom: '1rem',
                    marginBottom: '1.25rem',
                    borderBottom: '1px solid rgba(212, 175, 55, 0.16)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    letterSpacing: '0.14em',
                    color: 'var(--gold-primary)',
                  }}
                >
                  <span>PROFILE TELEMETRY</span>
                  <span>{brand.location}</span>
                </div>

                <div className="stats-grid">
                  {stats.map((item) => (
                    <div key={item.label}>
                      <div className="stat-value">{item.value}</div>
                      <div className="stat-label">{item.label}</div>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 02 // KEY PROJECTS & RESEARCH */}
        <section id="works" className="section-block">
          <div className="container-studio">
            <div className="interactive" style={{ maxWidth: '720px' }}>
              <div className="section-kicker">
                <span>02 // KEY PROJECTS & RESEARCH</span>
                <span style={{ opacity: 0.4 }}>·</span>
                <span>HOVER TO MORPH 3D ARTIFACT</span>
              </div>
              <h2 className="section-heading">
                Engineering, Research & <em className="gold-gradient-text">Design</em>
              </h2>
              <p style={{ color: 'var(--text-champagne)', fontSize: '0.98rem', lineHeight: 1.7 }}>
                Hover any project to morph the live wireframe sculpture behind the viewport. Click a
                card to inspect architecture specs, patent milestones, and technical implementation.
              </p>
            </div>

            <div className="works-grid">
              {projects.map((project, idx) => {
                const isActive = activeSculpture === project.sculptureType;
                return (
                  <article
                    key={project.id}
                    className={`obsidian-card project-card interactive ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveSculpture(project.sculptureType)}
                    onFocus={() => setActiveSculpture(project.sculptureType)}
                    onClick={() => setSelectedProjectIdx(idx)}
                    tabIndex={0}
                    role="button"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProjectIdx(idx);
                      }
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '1rem',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.7rem',
                          letterSpacing: '0.14em',
                          color: 'var(--gold-bright)',
                        }}
                      >
                        <span>
                          {project.index} / {project.category.toUpperCase()}
                        </span>
                        <span style={{ color: 'var(--text-champagne)' }}>{project.year}</span>
                      </div>

                      {project.coverImage && (
                        <div className="project-cover-wrap">
                          <img src={project.coverImage} alt={project.title} loading="lazy" />
                        </div>
                      )}

                      <h3
                        className="font-serif-editorial"
                        style={{
                          fontSize: 'clamp(1.65rem, 2.5vw, 2.15rem)',
                          fontWeight: 600,
                          lineHeight: 1.1,
                          marginBottom: '0.75rem',
                        }}
                      >
                        {project.title}
                      </h3>

                      <p
                        style={{
                          fontSize: '0.9rem',
                          lineHeight: 1.65,
                          color: 'var(--text-champagne)',
                          marginBottom: '1.35rem',
                        }}
                      >
                        {project.summary}
                      </p>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        paddingTop: '1rem',
                        borderTop: '1px solid rgba(212, 175, 55, 0.14)',
                      }}
                    >
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                        {project.tools.slice(0, 3).map((tool) => (
                          <span key={tool} className="tool-chip">
                            {tool}
                          </span>
                        ))}
                      </div>

                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.68rem',
                          letterSpacing: '0.12em',
                          color: 'var(--gold-bright)',
                        }}
                      >
                        BREAKDOWN <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Curated Visual Archive from G:\portfolio */}
            <div className="archive-block interactive">
              <div className="archive-header">
                <div>
                  <div className="section-kicker" style={{ marginBottom: '0.45rem' }}>
                    <ImageIcon size={14} />
                    <span>CURATED VISUAL ARCHIVE · 14 DELIVERABLES</span>
                  </div>
                  <h3
                    className="font-serif-editorial"
                    style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 500 }}
                  >
                    Prototypes, Patent Renders & <em className="gold-gradient-text">Photoshop Works</em>
                  </h3>
                </div>

                <div className="archive-filters" role="group" aria-label="Filter visual archive">
                  {ARCHIVE_CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setArchiveFilter(category)}
                      className={`archive-filter-btn ${archiveFilter === category ? 'active' : ''}`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="archive-grid">
                {filteredArchive.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className="archive-card"
                    onClick={() =>
                      setLightboxState({ items: filteredArchive, index: idx })
                    }
                  >
                    <div className="archive-thumb">
                      <img src={item.src} alt={item.title} loading="lazy" />
                    </div>
                    <div className="archive-meta">
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.62rem',
                          letterSpacing: '0.14em',
                          textTransform: 'uppercase',
                          color: 'var(--gold-bright)',
                        }}
                      >
                        {item.category}
                      </span>
                      <span
                        className="font-serif-editorial"
                        style={{ fontSize: '1.22rem', fontWeight: 600, lineHeight: 1.15 }}
                      >
                        {item.title}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.67rem',
                          color: 'var(--text-champagne)',
                        }}
                      >
                        {item.subtitle}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 03 // TECHNICAL SKILLS & STACK */}
        <section id="pipeline" className="section-block">
          <div className="container-studio">
            <div className="interactive" style={{ maxWidth: '720px' }}>
              <div className="section-kicker">
                <span>03 // TECHNICAL SKILLS & CAPABILITIES</span>
              </div>
              <h2 className="section-heading">
                From <em className="gold-gradient-text">Embedded Sensors to AI & Design</em>
              </h2>
              <p style={{ color: 'var(--text-champagne)', fontSize: '0.98rem', lineHeight: 1.7 }}>
                Switch between <strong>Wire</strong>, <strong>Beauty PBR</strong>, and{' '}
                <strong>Clay</strong> in the bottom Lookdev HUD to inspect topology and surface
                materials in real time.
              </p>
            </div>

            <div className="pipeline-grid">
              {pipeline.map((stage) => (
                <div key={stage.step} className="obsidian-card pipeline-card interactive">
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.18em',
                      color: 'var(--gold-primary)',
                      marginBottom: '0.85rem',
                    }}
                  >
                    PILLAR {stage.step}
                  </div>
                  <h3
                    className="font-serif-editorial"
                    style={{ fontSize: '1.65rem', fontWeight: 600, marginBottom: '0.65rem' }}
                  >
                    {stage.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.88rem',
                      lineHeight: 1.65,
                      color: 'var(--text-champagne)',
                      marginBottom: '1.15rem',
                    }}
                  >
                    {stage.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {stage.tags.map((tag) => (
                      <span key={tag} className="tool-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="obsidian-card tools-strip interactive">
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.14em',
                  color: 'var(--gold-bright)',
                  marginRight: '0.75rem',
                }}
              >
                <Layers size={14} /> CORE TOOLS & TECHNOLOGIES:
              </span>
              {tools.map((tool) => (
                <span key={tool} className="tool-chip">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 04 // PATENTS, EXPERIENCE & EDUCATION */}
        <section id="studio" className="section-block">
          <div className="container-studio">
            <div className="studio-split">
              <div className="interactive">
                <div className="section-kicker">
                  <span>04 // PROFILE & CREDENTIALS</span>
                </div>
                <h2 className="section-heading">
                  Bridging <em className="gold-gradient-text">AI Systems & Visual Craft</em>
                </h2>
                <p
                  style={{
                    color: 'var(--text-champagne)',
                    fontSize: '1rem',
                    lineHeight: 1.75,
                    marginBottom: '1.25rem',
                  }}
                >
                  {brand.name} is an Artificial Intelligence & Machine Learning undergraduate at New
                  Horizon College of Engineering, Bengaluru (Expected 2027), combining Multi-Agent
                  Reinforcement Learning and embedded Computer Vision with commercial Photoshop
                  graphic design.
                </p>
                <p style={{ color: 'var(--text-champagne)', fontSize: '0.96rem', lineHeight: 1.75 }}>
                  As a co-inventor on published Indian Patent No. 202541122395 A and Form 2
                  Industrial Design filings, every build focuses on practical safety hardware,
                  measurable ML performance gains, and polished visual storytelling.
                </p>
              </div>

              <div className="obsidian-card interactive" style={{ borderRadius: '1.25rem', padding: '1.85rem' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.16em',
                    color: 'var(--gold-bright)',
                    marginBottom: '1.15rem',
                  }}
                >
                  <Award size={15} />
                  <span>PATENTS, EXPERIENCE & EDUCATION</span>
                </div>

                <div>
                  {recognition.map((item) => (
                    <div key={item.award} className="recognition-row">
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          color: 'var(--gold-primary)',
                        }}
                      >
                        {item.year}
                      </span>
                      <span style={{ fontSize: '0.92rem', fontWeight: 500 }}>{item.award}</span>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          color: 'var(--text-champagne)',
                          textAlign: 'right',
                        }}
                      >
                        {item.project}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 // CONTACT & COLLABORATION */}
        <section id="contact" className="section-block" style={{ paddingBottom: '8rem' }}>
          <div className="container-studio">
            <div className="contact-grid">
              <div className="interactive">
                <div className="section-kicker">
                  <span>05 // GET IN TOUCH</span>
                </div>
                <h2 className="section-heading">
                  Let’s Build Something <em className="gold-gradient-text">Impactful</em>
                </h2>
                <p
                  style={{
                    color: 'var(--text-champagne)',
                    fontSize: '1rem',
                    lineHeight: 1.75,
                    marginBottom: '2rem',
                    maxWidth: '480px',
                  }}
                >
                  Open to AI/ML & Computer Vision internships, embedded IoT collaborations, and
                  commercial Photoshop graphic design commissions.
                </p>

                <div
                  className="obsidian-card"
                  style={{
                    padding: '1.35rem 1.5rem',
                    borderRadius: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    marginBottom: '1.75rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <Mail size={18} color="#f3d37a" />
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.64rem',
                          letterSpacing: '0.14em',
                          color: 'var(--text-dim)',
                        }}
                      >
                        DIRECT EMAIL
                      </div>
                      <div style={{ fontSize: '0.98rem', fontWeight: 500 }}>{brand.email}</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-obsidian"
                    style={{ padding: '0.55rem 0.95rem', fontSize: '0.68rem' }}
                  >
                    {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith('http') ? '_blank' : undefined}
                      rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="btn-obsidian"
                      style={{
                        padding: '0.55rem 1.05rem',
                        fontSize: '0.68rem',
                        textDecoration: 'none',
                      }}
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight size={13} />
                    </a>
                  ))}
                </div>
              </div>

              <div
                className="obsidian-card interactive"
                style={{ borderRadius: '1.35rem', padding: '2rem' }}
              >
                {inquirySent ? (
                  <div
                    style={{
                      minHeight: '320px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'flex-start',
                      gap: '1rem',
                    }}
                  >
                    <span className="tool-chip" style={{ color: 'var(--gold-bright)' }}>
                      MESSAGE RECEIVED
                    </span>
                    <h3 className="font-serif-editorial" style={{ fontSize: '2.2rem' }}>
                      Thank you for reaching out.
                    </h3>
                    <p style={{ color: 'var(--text-champagne)', lineHeight: 1.65 }}>
                      Your inquiry has been noted. You can also reach me directly at{' '}
                      <strong>{brand.email}</strong> or via LinkedIn.
                    </p>
                    <button
                      type="button"
                      onClick={() => setInquirySent(false)}
                      className="btn-obsidian"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleInquirySubmit}
                    style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}
                  >
                    <div>
                      <label
                        htmlFor="contact-name"
                        style={{
                          display: 'block',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.66rem',
                          letterSpacing: '0.14em',
                          color: 'var(--gold-primary)',
                          marginBottom: '0.45rem',
                        }}
                      >
                        YOUR NAME / ORGANIZATION
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        className="studio-input"
                        placeholder="Recruiter, Collaborator, or Client Name"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        style={{
                          display: 'block',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.66rem',
                          letterSpacing: '0.14em',
                          color: 'var(--gold-primary)',
                          marginBottom: '0.45rem',
                        }}
                      >
                        EMAIL ADDRESS
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        className="studio-input"
                        placeholder="you@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-scope"
                        style={{
                          display: 'block',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.66rem',
                          letterSpacing: '0.14em',
                          color: 'var(--gold-primary)',
                          marginBottom: '0.45rem',
                        }}
                      >
                        OPPORTUNITY / PROJECT TYPE
                      </label>
                      <select
                        id="contact-scope"
                        className="studio-input"
                        value={formState.scope}
                        onChange={(e) => setFormState({ ...formState, scope: e.target.value })}
                      >
                        <option>AI/ML & Computer Vision Engineering</option>
                        <option>Embedded IoT & Hardware Prototyping</option>
                        <option>Graphic Design & Photo Retouching</option>
                        <option>Internship / Full-Time Role</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-brief"
                        style={{
                          display: 'block',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.66rem',
                          letterSpacing: '0.14em',
                          color: 'var(--gold-primary)',
                          marginBottom: '0.45rem',
                        }}
                      >
                        MESSAGE OR PROJECT BRIEF
                      </label>
                      <textarea
                        id="contact-brief"
                        rows={4}
                        required
                        className="studio-input"
                        placeholder="Share details about the role, research collaboration, or design project..."
                        value={formState.brief}
                        onChange={(e) => setFormState({ ...formState, brief: e.target.value })}
                      />
                    </div>

                    <button type="submit" className="btn-gold" style={{ justifyContent: 'center' }}>
                      <span>Send Inquiry</span>
                      <ArrowUpRight size={16} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Lookdev HUD */}
      <LookdevHud
        renderMode={renderMode}
        onChangeRenderMode={setRenderMode}
        inspectMode={inspectMode}
        onToggleInspectMode={() => setInspectMode((prev) => !prev)}
        activeSection={activeSection}
        activeSculpture={activeSculpture}
        onResetSculpture={() => setActiveSculpture('monolith')}
      />

      {/* Project Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectIdx(null)}
        onPrev={() =>
          setSelectedProjectIdx((idx) => (idx - 1 + projects.length) % projects.length)
        }
        onNext={() => setSelectedProjectIdx((idx) => (idx + 1) % projects.length)}
        onInspectArtifact={handleInspectArtifact}
        onOpenImage={(item) => setLightboxState({ item })}
      />

      {/* Fullscreen Lightbox for Archive & Modal Images */}
      <ArchiveLightbox
        item={activeLightboxItem}
        onClose={() => setLightboxState(null)}
        onPrev={
          lightboxState?.items
            ? () =>
                setLightboxState((prev) => ({
                  ...prev,
                  index: (prev.index - 1 + prev.items.length) % prev.items.length,
                }))
            : undefined
        }
        onNext={
          lightboxState?.items
            ? () =>
                setLightboxState((prev) => ({
                  ...prev,
                  index: (prev.index + 1) % prev.items.length,
                }))
            : undefined
        }
      />
    </div>
  );
}
