import React from 'react';

// ──────────────────────────────────────────────────────────────────────────
// PRODUCTION SCREENS — faithful rebuild of the live "Gestor de videos" tool
// (marketplace.elconfi.net/video), reconstructed from screenshots for Figma
// capture. Self-contained: plain CSS via inline style objects + inline SVG,
// NO MUI, NO portfolio theme — this is the REAL production look (white/black,
// orange only in the transcription progress), not the prototype reskin.
//
// Routed from App.tsx via ?screen=prod-*:
//   prod-library              → empty Library
//   prod-detail               → video detail, transcribing (progress banner)
//   prod-upload-auto          → "Nuevo análisis" modal, Automático mode
//   prod-upload-custom         → modal, Personalizado mode, file loaded
//   prod-upload-custom-empty   → modal, Personalizado mode, no file yet
// ──────────────────────────────────────────────────────────────────────────

const C = {
  ink: '#111111',
  body: '#6B7280',
  muted: '#9CA3AF',
  border: '#E5E7EB',
  borderStrong: '#D1D5DB',
  surface: '#FFFFFF',
  fill: '#F3F4F6',
  fillSoft: '#F9FAFB',
  black: '#161616',
  danger: '#DC2626',
  // transcription progress (the only accent in the product)
  orange: '#EA580C',
  amberText: '#92400E',
  amberBg: '#FEF9E7',
  amberBgSolid: '#FEF3C7',
  amberBorder: '#FCD34D',
  amberTrack: '#FDE9B8',
};

const SANS = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
const SERIF = "Georgia, 'Times New Roman', 'Times', serif";

// ── Icons (inline SVG) ──────────────────────────────────────────────────────

const IconGrid = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
    {[0, 7, 14].flatMap(y => [0, 7, 14].map(x => (
      <rect key={`${x}-${y}`} x={x} y={y} width={6} height={6} rx={1} />
    )))}
  </svg>
);

const IconArrowLeft = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
  </svg>
);

const IconFile = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" />
    <line x1="8" y1="13" x2="12" y2="13" /><line x1="8" y1="17" x2="11" y2="17" />
  </svg>
);

const IconPencil = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </svg>
);

const IconRefresh = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" />
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
  </svg>
);

const IconPlus = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" aria-hidden>
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const IconTrash = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" />
  </svg>
);

const IconSearch = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const IconFolder = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
  </svg>
);

const IconVideo = ({ size = 38 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
  </svg>
);

const IconUploadCloud = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z" />
  </svg>
);

const IconClose = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const IconChevronDown = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const IconDownload = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const IconCircle = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
    <circle cx="12" cy="12" r="9" />
  </svg>
);

const IconCheckCircle = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.1 14.2-4-4 1.4-1.4 2.6 2.6 5.4-5.4 1.4 1.4-6.8 6.8z" />
  </svg>
);

const IconPlayTri = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M8 5v14l11-7z" />
  </svg>
);

// ── Shared building blocks ──────────────────────────────────────────────────

const Header: React.FC = () => (
  <header style={{
    height: 80, display: 'flex', alignItems: 'center', padding: '0 40px',
    borderBottom: `1px solid ${C.border}`, background: C.surface, position: 'relative',
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: C.ink, zIndex: 1 }}>
      <IconGrid />
      <span style={{ fontFamily: SANS, fontSize: 18, fontWeight: 500, color: C.ink }}>Menú</span>
    </div>
    <div style={{
      position: 'absolute', left: 0, right: 0, textAlign: 'center', pointerEvents: 'none',
    }}>
      <span style={{ fontFamily: SERIF, fontSize: 30, fontWeight: 700, color: C.ink, letterSpacing: '-0.01em' }}>
        El Confidencial
      </span>
    </div>
    <div style={{ marginLeft: 'auto', zIndex: 1 }}>
      <span style={{ fontFamily: SANS, fontSize: 18, fontWeight: 400, color: C.ink }}>Cerrar sesión</span>
    </div>
  </header>
);

const btnBase: React.CSSProperties = {
  fontFamily: SANS, fontSize: 14, fontWeight: 600, letterSpacing: '0.06em',
  textTransform: 'uppercase', borderRadius: 10, padding: '14px 22px', cursor: 'pointer',
  display: 'inline-flex', alignItems: 'center', gap: 10, border: '1px solid transparent',
  lineHeight: 1, whiteSpace: 'nowrap',
};
const btnPrimary: React.CSSProperties = { ...btnBase, background: C.black, color: '#fff' };
const btnOutline: React.CSSProperties = { ...btnBase, background: C.surface, color: C.ink, border: `1px solid ${C.borderStrong}` };
const btnDisabled: React.CSSProperties = { ...btnBase, background: C.fill, color: C.muted, cursor: 'default' };

const label: React.CSSProperties = {
  fontFamily: SANS, fontSize: 13, fontWeight: 700, letterSpacing: '0.09em',
  textTransform: 'uppercase', color: C.body,
};

// ── Library (empty state) ───────────────────────────────────────────────────

const LibraryScreen: React.FC = () => (
  <div style={{ padding: '48px 40px', fontFamily: SANS }}>
    {/* title row */}
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
      <div>
        <h1 style={{ margin: 0, fontSize: 40, fontWeight: 800, color: C.ink, letterSpacing: '-0.02em' }}>Tu Biblioteca</h1>
        <p style={{ margin: '8px 0 0', fontSize: 16, color: C.body }}>Historial completo de clips generados</p>
      </div>
      <div style={{ display: 'flex', gap: 14 }}>
        <button style={btnOutline}><IconFolder /> Nueva carpeta</button>
        <button style={btnPrimary}><IconPlus /> Nuevo analisis</button>
      </div>
    </div>

    {/* search + filters row */}
    <div style={{ display: 'flex', gap: 16, marginTop: 40 }}>
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px', height: 52,
        border: `1px solid ${C.border}`, borderRadius: 12, color: C.muted, background: C.surface,
      }}>
        <IconSearch />
        <span style={{ fontSize: 16, color: C.muted }}>Buscar proyectos o clips...</span>
      </div>
      <div style={{ display: 'flex', border: `1px solid ${C.border}`, borderRadius: 12, overflow: 'hidden', height: 52 }}>
        {[['Todos', true], ['Ultima semana', false], ['Ultimo mes', false]].map(([t, active], i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', padding: '0 22px', fontSize: 13, fontWeight: 700,
            letterSpacing: '0.06em', textTransform: 'uppercase',
            background: active ? C.black : C.surface, color: active ? '#fff' : C.body,
            borderLeft: i ? `1px solid ${C.border}` : 'none',
          }}>{t as string}</div>
        ))}
      </div>
    </div>

    {/* videos section label */}
    <div style={{ ...label, marginTop: 40 }}>Videos</div>

    {/* empty state */}
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, padding: '120px 0' }}>
      <div style={{
        width: 88, height: 88, borderRadius: '50%', background: C.fill, color: C.muted,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}><IconVideo /></div>
      <div style={{ fontSize: 24, fontWeight: 800, color: C.ink }}>No hay videos</div>
      <div style={{ fontSize: 16, color: C.body, marginTop: -8 }}>Sube tu primer video para empezar</div>
      <button style={{ ...btnOutline, marginTop: 8 }}><IconPlus /> Nuevo analisis</button>
    </div>
  </div>
);

// ── Video detail (transcribing) ─────────────────────────────────────────────

const DetailScreen: React.FC = () => (
  <div style={{ padding: '40px 40px', fontFamily: SANS }}>
    {/* back */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: C.body, marginBottom: 28 }}>
      <IconArrowLeft />
      <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Volver a videos</span>
    </div>

    {/* title row */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
      <div style={{
        width: 54, height: 54, borderRadius: '50%', background: C.fill, color: C.ink,
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}><IconFile size={26} /></div>
      <h1 style={{ margin: 0, fontSize: 32, fontWeight: 800, color: C.ink, letterSpacing: '-0.01em' }}>videoplayback.mp4</h1>
      <span style={{ color: C.muted, display: 'flex' }}><IconPencil /></span>
      <span style={{
        background: C.amberBgSolid, color: C.amberText, fontSize: 14, fontWeight: 700,
        padding: '7px 14px', borderRadius: 20,
      }}>Transcribiendo 0%</span>
    </div>

    {/* meta */}
    <div style={{ fontSize: 15, color: C.body, marginTop: 12, marginLeft: 72 }}>
      103:46 · 278.07 MB · 2026-05-29 17:22:36
    </div>

    {/* actions */}
    <div style={{ display: 'flex', gap: 14, marginTop: 26 }}>
      <button style={btnDisabled}><IconRefresh /> Procesando...</button>
      <button style={btnOutline}><IconPlus /> Clip manual</button>
    </div>

    {/* progress banner */}
    <div style={{
      marginTop: 36, background: C.amberBg, border: `1px solid ${C.amberBorder}`,
      borderRadius: 16, padding: '26px 30px', display: 'flex', alignItems: 'flex-start', gap: 22,
    }}>
      <div style={{
        width: 30, height: 30, borderRadius: '50%', border: `3px solid ${C.amberTrack}`,
        borderTopColor: C.orange, marginTop: 2, flexShrink: 0,
      }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: C.orange }}>Transcribiendo audio · Calculando tiempo estimado...</div>
        <div style={{ fontSize: 15, color: C.amberText, marginTop: 6 }}>
          0% completado — <span style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', color: C.orange }}>00:10</span>
        </div>
        <div style={{ height: 8, borderRadius: 8, background: C.amberTrack, marginTop: 18, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: '2%', background: C.orange, borderRadius: 8 }} />
        </div>
      </div>
    </div>
  </div>
);

// ── Upload modal ────────────────────────────────────────────────────────────

const formatChips = [['.MP4', '.MOV', '.AVI', '.MKV', '.WEBM'], ['.MP3', '.WAV', '.M4A', '.AAC']];

const Chip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{
    fontFamily: SANS, fontSize: 14, fontWeight: 600, color: C.body, padding: '6px 14px',
    border: `1px solid ${C.border}`, borderRadius: 20, background: C.surface,
  }}>{children}</span>
);

const DropzoneFull: React.FC = () => (
  <div style={{
    border: `2px dashed ${C.borderStrong}`, borderRadius: 14, padding: '54px 24px',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, height: '100%',
    justifyContent: 'center', minHeight: 460,
  }}>
    <span style={{ color: C.ink }}><IconUploadCloud /></span>
    <div style={{ fontSize: 20, fontWeight: 800, color: C.ink }}>Sube tu archivo</div>
    <div style={{ fontSize: 15, color: C.body, marginTop: -6 }}>Arrastra aquí o haz clic para seleccionar</div>
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginTop: 8 }}>
      {formatChips[0].map(f => <Chip key={f}>{f}</Chip>)}
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
      {formatChips[1].map(f => <Chip key={f}>{f}</Chip>)}
    </div>
  </div>
);

const DropzoneCompact: React.FC = () => (
  <div style={{
    border: `2px dashed ${C.borderStrong}`, borderRadius: 14, padding: '32px 24px',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
  }}>
    <span style={{ color: C.ink }}><IconUploadCloud size={34} /></span>
    <div style={{ fontSize: 18, fontWeight: 800, color: C.ink }}>Añadir más archivos</div>
    <div style={{ fontSize: 14, color: C.body, marginTop: -4 }}>Arrastra aquí o haz clic para seleccionar</div>
  </div>
);

const FileRow: React.FC = () => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 16, padding: '18px 20px', marginTop: 22,
    background: C.fillSoft, border: `1px solid ${C.border}`, borderRadius: 14,
  }}>
    <div style={{
      width: 40, height: 40, borderRadius: 10, background: '#EceCEF', color: C.ink,
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    }}><IconFile size={22} /></div>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 17, fontWeight: 700, color: C.ink }}>videoplayback.mp4</div>
      <span style={{
        display: 'inline-block', marginTop: 6, fontSize: 12, fontWeight: 600, color: C.body,
        background: C.fill, padding: '3px 10px', borderRadius: 6,
      }}>278.1 MB</span>
    </div>
    <span style={{ color: C.danger, display: 'flex', cursor: 'pointer' }}><IconTrash /></span>
  </div>
);

const ModeToggle: React.FC<{ mode: 'auto' | 'custom' }> = ({ mode }) => (
  <div style={{ display: 'flex', background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: 5, gap: 4 }}>
    {([['Automático', 'auto'], ['Personalizado', 'custom']] as const).map(([t, m]) => {
      const active = m === mode;
      return (
        <div key={m} style={{
          flex: 1, textAlign: 'center', padding: '12px 0', borderRadius: 9, fontSize: 16, fontWeight: 600,
          background: active ? C.black : 'transparent', color: active ? '#fff' : C.ink, cursor: 'pointer',
        }}>{t}</div>
      );
    })}
  </div>
);

const AutoPanel: React.FC = () => (
  <div style={{ marginTop: 26 }}>
    <div style={{ background: C.fillSoft, border: `1px solid ${C.border}`, borderRadius: 14, padding: '26px 26px' }}>
      <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: C.body }}>
        La IA analizará la transcripción buscando alrededor de <b style={{ color: C.ink }}>10 clips</b> de
        aproximadamente <b style={{ color: C.ink }}>60 segundos</b>. Los clips se recortan al inicio y fin de frases completas.
      </p>
      {/* diagram */}
      <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <div style={{ width: '70%', height: 14, borderRadius: 8, background: C.border, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
          {[0, 1, 2].map(i => <div key={i} style={{ width: '22%', height: 14, borderRadius: 8, background: C.black }} />)}
        </div>
        <div style={{ display: 'flex', gap: '12%', color: C.muted }}>
          {[0, 1, 2].map(i => <span key={i} style={{ fontSize: 18 }}>↓</span>)}
        </div>
        <div style={{ display: 'flex', gap: 20 }}>
          {['Clip 1', 'Clip 2', 'Clip 3'].map(c => (
            <span key={c} style={{ background: C.black, color: '#fff', fontSize: 13, fontWeight: 600, padding: '7px 16px', borderRadius: 8 }}>{c}</span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Stepper: React.FC = () => (
  <div style={{ display: 'flex', alignItems: 'center', border: `1px solid ${C.border}`, borderRadius: 12, width: 'fit-content', overflow: 'hidden' }}>
    <div style={{ width: 54, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.ink, fontSize: 22, cursor: 'pointer' }}>−</div>
    <div style={{ width: 64, textAlign: 'center', fontSize: 20, fontWeight: 700, color: C.ink, borderLeft: `1px solid ${C.border}`, borderRight: `1px solid ${C.border}`, lineHeight: '52px' }}>5</div>
    <div style={{ width: 54, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.ink, fontSize: 22, cursor: 'pointer' }}>+</div>
  </div>
);

const Slider: React.FC = () => (
  <div style={{ position: 'relative', height: 20, display: 'flex', alignItems: 'center', marginTop: 8 }}>
    <div style={{ height: 4, borderRadius: 4, background: C.border, width: '100%' }} />
    <div style={{ position: 'absolute', left: 0, height: 4, borderRadius: 4, background: C.black, width: '28%' }} />
    <div style={{ position: 'absolute', left: '28%', width: 20, height: 20, borderRadius: '50%', background: C.black, transform: 'translateX(-50%)' }} />
  </div>
);

const CustomPanel: React.FC = () => (
  <div style={{ marginTop: 26 }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={label}>Configuración del análisis</span>
      <span style={{ ...label, color: C.body, cursor: 'pointer' }}>Restablecer</span>
    </div>

    <div style={{ ...label, marginTop: 30 }}>Clips objetivo</div>
    <div style={{ marginTop: 12 }}><Stepper /></div>

    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 34 }}>
      <span style={label}>Duración objetivo por clip</span>
      <span style={{ fontFamily: SANS, fontSize: 17, fontWeight: 700, color: C.ink }}>45s</span>
    </div>
    <Slider />

    <div style={{ ...label, marginTop: 34 }}>Instrucciones extra</div>
    <div style={{
      marginTop: 12, border: `1px solid ${C.border}`, borderRadius: 12, padding: '16px 18px',
      minHeight: 92, fontSize: 16, color: C.muted, fontFamily: SANS,
    }}>Detalla las instrucciones para conseguir un mejor resultado</div>
  </div>
);

type UploadMode = 'auto' | 'custom';
const UploadModal: React.FC<{ mode: UploadMode; hasFile: boolean }> = ({ mode, hasFile }) => (
  <>
    {/* dim the library underneath */}
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(40,40,40,0.55)' }} />
    <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{
        width: 1100, maxWidth: '100%', background: C.surface, borderRadius: 20, padding: 40,
        boxShadow: '0 24px 70px rgba(0,0,0,0.30)', fontFamily: SANS,
      }}>
        {/* header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ margin: 0, fontSize: 28, fontWeight: 800, color: C.ink, letterSpacing: '-0.01em' }}>Nuevo análisis</h2>
          <span style={{ color: C.body, cursor: 'pointer', display: 'flex' }}><IconClose /></span>
        </div>

        {/* two columns */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, marginTop: 30 }}>
          <div>
            {hasFile ? (<><DropzoneCompact /><FileRow /></>) : <DropzoneFull />}
          </div>
          <div>
            <ModeToggle mode={mode} />
            {mode === 'auto' ? <AutoPanel /> : <CustomPanel />}
          </div>
        </div>

        {/* footer */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 14, marginTop: 36 }}>
          <button style={btnOutline}>Cancelar</button>
          <button style={hasFile ? btnPrimary : btnDisabled}>Empezar análisis</button>
        </div>
      </div>
    </div>
  </>
);

// ════════════════════════════════════════════════════════════════════════════
// V1 REDESIGN ("AI Clip Master") — Kike's polished pass on the production tool.
// 1200px centred container, 2px button radius, sans-serif centred wordmark
// instead of the El Confidencial serif logo. Screens: results grid + the two
// clip editor modals. Routed via ?screen=prod-results | prod-clip-editor |
// prod-clip-manual.
// ════════════════════════════════════════════════════════════════════════════

const V = {
  ink: '#111111', body: '#6B7280', muted: '#9CA3AF',
  border: '#E5E7EB', borderStrong: '#D1D5DB',
  surface: '#FFFFFF', page: '#FFFFFF', fill: '#F3F4F6', fillSoft: '#F9FAFB',
  black: '#161616', danger: '#DC2626',
  green: '#16A34A', amber: '#CA8A04', yellow: '#FDE68A',
  in: '#16A34A', out: '#DC2626',
};

const RADIUS = 2; // Kike's button radius

const HeaderV1: React.FC = () => (
  <header style={{
    height: 72, display: 'flex', alignItems: 'center', padding: '0 32px',
    borderBottom: `1px solid ${V.border}`, background: V.surface, position: 'relative',
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: V.ink, zIndex: 1 }}>
      <IconGrid />
      <span style={{ fontFamily: SANS, fontSize: 17, fontWeight: 500, color: V.ink }}>Menú</span>
    </div>
    <div style={{ position: 'absolute', left: 0, right: 0, textAlign: 'center', pointerEvents: 'none' }}>
      <span style={{ fontFamily: SANS, fontSize: 18, fontWeight: 800, color: V.ink, letterSpacing: '-0.01em' }}>
        AI Clip Master
      </span>
    </div>
    <div style={{ marginLeft: 'auto', zIndex: 1 }}>
      <span style={{ fontFamily: SANS, fontSize: 16, fontWeight: 400, color: '#374151' }}>Cerrar sesión</span>
    </div>
  </header>
);

const vBtn: React.CSSProperties = {
  fontFamily: SANS, fontSize: 14, fontWeight: 600, letterSpacing: '0.84px',
  textTransform: 'uppercase', borderRadius: RADIUS, height: 48, padding: '0 22px', cursor: 'pointer',
  display: 'inline-flex', alignItems: 'center', gap: 9, border: '1px solid transparent',
  lineHeight: 1, whiteSpace: 'nowrap', boxSizing: 'border-box',
};
const vBtnPrimary: React.CSSProperties = { ...vBtn, background: V.black, color: '#fff' };
const vBtnOutline: React.CSSProperties = { ...vBtn, background: V.surface, color: V.ink, border: `1px solid ${V.borderStrong}` };
const vBtnGhost: React.CSSProperties = { ...vBtn, background: 'transparent', color: V.body, padding: '0 18px' };

const MONO = "'SFMono-Regular', ui-monospace, Menlo, monospace";

const Shell: React.FC<{ children: React.ReactNode; dim?: boolean }> = ({ children, dim }) => (
  <div style={{ minHeight: '100vh', background: V.page, filter: dim ? 'none' : undefined }}>
    <HeaderV1 />
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '48px 24px 80px' }}>{children}</div>
  </div>
);

// ── Clip card ────────────────────────────────────────────────────────────────

type CardData = {
  title: string; score: number; range: string; dur: string;
  cat: string; selected?: boolean; banner?: string; tone: 'dark' | 'warm';
};

const CARDS: CardData[] = [
  { title: 'China lidera sectores clave', score: 7.5, range: '00:00 – 00:47', dur: '47s', cat: 'Educativo', tone: 'dark' },
  { title: 'España, trenes y la competencia china', score: 6.8, range: '00:48 – 01:32', dur: '44s', cat: 'Educativo', tone: 'warm' },
  { title: 'Pagos móviles y la ventaja china', score: 7.1, range: '01:52 – 02:50', dur: '58s', cat: 'Educativo', tone: 'warm', selected: true },
  { title: 'La lectura estratégica de China', score: 6.9, range: '05:43 – 06:34', dur: '51s', cat: 'Inspiracional', tone: 'dark' },
  { title: 'Por qué las tierras raras importan', score: 7.8, range: '15:48 – 16:50', dur: '63s', cat: 'Educativo', tone: 'warm', banner: 'ENLACE EN LA DESCRIPCIÓN' },
];

const ScoreBadge: React.FC<{ score: number }> = ({ score }) => (
  <div style={{
    width: 38, height: 38, borderRadius: '50%', flexShrink: 0,
    background: score >= 7 ? V.green : V.amber, color: '#fff',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: SANS, fontSize: 14, fontWeight: 700,
  }}>{score.toFixed(1)}</div>
);

const Thumb: React.FC<{ tone: 'dark' | 'warm'; banner?: string }> = ({ tone, banner }) => (
  <div style={{
    position: 'relative', aspectRatio: '16 / 10', borderRadius: 0,
    background: tone === 'dark'
      ? 'linear-gradient(135deg,#1c1c22 0%,#2b2b33 60%,#15151a 100%)'
      : 'linear-gradient(135deg,#3a3026 0%,#5a4632 55%,#241d16 100%)',
    overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    <span style={{ position: 'absolute', top: 12, left: 14, fontFamily: SANS, fontSize: 13, fontWeight: 800, color: 'rgba(255,255,255,0.85)', letterSpacing: '0.04em' }}>LFDE</span>
    <div style={{
      width: 52, height: 52, borderRadius: '50%', background: 'rgba(255,255,255,0.92)', color: '#111',
      display: 'flex', alignItems: 'center', justifyContent: 'center', paddingLeft: 4,
    }}><IconPlayTri size={24} /></div>
    {banner && (
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, padding: '12px 0',
        background: 'linear-gradient(90deg,#C8901E,#F0C04A,#C8901E)', textAlign: 'center',
        fontFamily: SANS, fontWeight: 800, fontSize: 15, color: '#3a2a00', letterSpacing: '0.02em',
        borderTop: '3px solid #8a5a12',
      }}>{banner}</div>
    )}
  </div>
);

const ClipCard: React.FC<{ c: CardData }> = ({ c }) => (
  <div style={{
    border: c.selected ? `2px solid ${V.black}` : `1px solid ${V.border}`,
    borderRadius: 6, overflow: 'hidden', background: V.surface,
    boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
  }}>
    <Thumb tone={c.tone} banner={c.banner} />
    <div style={{ padding: '18px 20px 16px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <h3 style={{ margin: 0, fontFamily: SANS, fontSize: 17, fontWeight: 700, color: V.ink, lineHeight: 1.3 }}>{c.title}</h3>
        <ScoreBadge score={c.score} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 16, flexWrap: 'wrap' }}>
        <span style={{ fontFamily: MONO, fontSize: 13, color: V.body }}>{c.range}</span>
        <span style={{ fontFamily: MONO, fontSize: 13, color: V.muted }}>{c.dur}</span>
        <span style={{ fontFamily: SANS, fontSize: 12, fontWeight: 600, color: V.body, background: V.fill, padding: '4px 10px', borderRadius: 6 }}>{c.cat}</span>
        <span style={{ fontFamily: MONO, fontSize: 12, color: V.muted }}>2026-05-31 11:41:03</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 18, paddingTop: 16, borderTop: `1px solid ${V.border}` }}>
        <span style={{ fontFamily: SANS, fontSize: 15, color: V.body }}>Ver análisis IA</span>
        <span style={{ color: V.muted, display: 'flex' }}><IconChevronDown /></span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, paddingTop: 14, borderTop: `1px solid ${V.border}` }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 9, fontFamily: SANS, fontSize: 15, color: c.selected ? V.ink : V.body, fontWeight: c.selected ? 600 : 400 }}>
          {c.selected ? <span style={{ color: V.ink, display: 'flex' }}><IconCheckCircle /></span> : <span style={{ color: V.muted, display: 'flex' }}><IconCircle /></span>}
          {c.selected ? 'Deseleccionar' : 'Seleccionar'}
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 16, color: V.body }}>
          <IconPencil size={17} /><IconDownload size={17} /><IconTrash size={17} />
        </span>
      </div>
    </div>
  </div>
);

// ── Results screen ───────────────────────────────────────────────────────────

const ResultsScreen: React.FC = () => (
  <Shell>
    {/* back */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: V.muted, marginBottom: 26 }}>
      <IconArrowLeft />
      <span style={{ fontFamily: SANS, fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Volver a videos</span>
    </div>

    {/* title row */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{ width: 48, height: 48, borderRadius: '50%', background: V.fill, color: V.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <IconFile size={24} />
      </div>
      <h1 style={{ margin: 0, fontFamily: SANS, fontSize: 32, fontWeight: 800, color: V.ink, letterSpacing: '-0.025em' }}>videoplayback.mp4</h1>
      <span style={{ color: V.muted, display: 'flex' }}><IconPencil /></span>
    </div>
    <div style={{ fontFamily: SANS, fontSize: 14, color: V.body, marginTop: 10, marginLeft: 64 }}>
      16:51 · 44.45 MB · 2026-05-31 11:28:24 · Procesado en 12:36
    </div>

    {/* actions */}
    <div style={{ display: 'flex', gap: 14, marginTop: 24 }}>
      <button style={vBtnPrimary}><IconRefresh /> Nuevo análisis</button>
      <button style={vBtnOutline}><IconPlus /> Clip manual</button>
    </div>

    {/* search + sort */}
    <div style={{ display: 'flex', gap: 16, marginTop: 36 }}>
      <div style={{ width: 320, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', height: 48, border: `1px solid ${V.border}`, borderRadius: 10, color: V.muted, background: V.surface }}>
        <IconSearch />
        <span style={{ fontFamily: SANS, fontSize: 15, color: V.muted }}>Buscar clips...</span>
      </div>
      <div style={{ display: 'flex', border: `1px solid ${V.border}`, borderRadius: 10, overflow: 'hidden', height: 48 }}>
        {(['Recientes', 'Puntuación', 'Tiempo', 'Duración'] as const).map((t, i) => (
          <div key={t} style={{
            display: 'flex', alignItems: 'center', padding: '0 20px', fontFamily: SANS, fontSize: 13, fontWeight: 700,
            letterSpacing: '0.06em', textTransform: 'uppercase',
            background: i === 0 ? V.black : V.surface, color: i === 0 ? '#fff' : V.body,
            borderLeft: i ? `1px solid ${V.border}` : 'none',
          }}>{t}</div>
        ))}
      </div>
    </div>

    {/* selection bar */}
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 20,
      border: `1px solid ${V.border}`, borderRadius: 10, padding: '16px 22px', background: V.surface,
    }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: SANS, fontSize: 15, fontWeight: 600, color: V.ink }}>
        <span style={{ color: V.body, display: 'flex' }}><IconClose size={18} /></span>
        Seleccionados: 2/5
      </span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 28, fontFamily: SANS, fontSize: 15, color: V.ink }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><IconTrash size={18} /> Eliminar seleccionados</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><IconDownload size={18} /> Descargar seleccionados</span>
      </span>
    </div>

    {/* grid */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginTop: 24, alignItems: 'start' }}>
      {CARDS.map(c => <ClipCard key={c.title} c={c} />)}
    </div>
  </Shell>
);

// ── Library home (populated with projects) ───────────────────────────────────

type Project = { name: string; clips: number; ago: string };

const PROJECTS: Project[] = [
  { name: 'Masterclass_Finanzas_2025.mp4', clips: 2, ago: 'Hace 2 días' },
  { name: 'Podcast_Marketing_Digital_EP42.mp4', clips: 3, ago: 'Hace 1 semana' },
  { name: 'Entrevista_IA_Educacion_2025.mp4', clips: 2, ago: 'Hace 4 semanas' },
  { name: 'Webinar_Producto_Q2.mp4', clips: 5, ago: 'Hace 1 mes' },
  { name: 'Tertulia_Mercados_Mayo.mp4', clips: 4, ago: 'Hace 2 meses' },
];

const IconMoveFolder = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    <line x1="12" y1="11" x2="12" y2="17" /><polyline points="9 14 12 11 15 14" />
  </svg>
);

const IconChevronRight = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const ProjectRow: React.FC<{ p: Project; last: boolean }> = ({ p, last }) => (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '18px 24px', borderBottom: last ? 'none' : `1px solid ${V.border}`,
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, minWidth: 0 }}>
      <span style={{ width: 48, height: 48, borderRadius: 10, background: V.ink, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <IconFile size={24} />
      </span>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontFamily: SANS, fontSize: 16, fontWeight: 600, color: V.ink, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
        <div style={{ fontFamily: SANS, fontSize: 14, color: V.body, marginTop: 4 }}>{p.clips} clips</div>
      </div>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 22, color: V.body, flexShrink: 0 }}>
      <span style={{ display: 'flex', cursor: 'pointer' }}><IconPencil size={18} /></span>
      <span style={{ display: 'flex', cursor: 'pointer' }}><IconMoveFolder size={18} /></span>
      <span style={{ fontFamily: SANS, fontSize: 15, color: V.body, whiteSpace: 'nowrap' }}>{p.ago}</span>
      <span style={{ display: 'flex', color: V.muted }}><IconChevronRight size={18} /></span>
    </div>
  </div>
);

const LibraryHomeV1: React.FC = () => (
  <Shell>
    {/* title + actions */}
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
      <div>
        <h1 style={{ margin: 0, fontFamily: SANS, fontSize: 32, fontWeight: 800, color: V.ink, letterSpacing: '-0.025em' }}>Tu Biblioteca</h1>
        <p style={{ margin: '8px 0 0', fontFamily: SANS, fontSize: 16, color: V.body }}>Historial completo de clips generados</p>
      </div>
      <div style={{ display: 'flex', gap: 14 }}>
        <button style={vBtnOutline}><IconFolder /> Nueva carpeta</button>
        <button style={vBtnPrimary}><IconPlus /> Nuevo análisis</button>
      </div>
    </div>

    {/* search + filters */}
    <div style={{ display: 'flex', gap: 16, marginTop: 32 }}>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px', height: 48, border: `1px solid ${V.border}`, borderRadius: 10, color: V.muted, background: V.surface }}>
        <IconSearch />
        <span style={{ fontFamily: SANS, fontSize: 15, color: V.muted }}>Buscar proyectos o clips...</span>
      </div>
      <div style={{ display: 'flex', border: `1px solid ${V.border}`, borderRadius: 10, overflow: 'hidden', height: 48 }}>
        {(['Todos', 'Última semana', 'Último mes'] as const).map((t, i) => (
          <div key={t} style={{
            display: 'flex', alignItems: 'center', padding: '0 20px', fontFamily: SANS, fontSize: 13, fontWeight: 700,
            letterSpacing: '0.06em', textTransform: 'uppercase',
            background: i === 0 ? V.black : V.surface, color: i === 0 ? '#fff' : V.body,
            borderLeft: i ? `1px solid ${V.border}` : 'none',
          }}>{t}</div>
        ))}
      </div>
    </div>

    {/* videos label */}
    <div style={{ fontFamily: SANS, fontSize: 13, fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase', color: V.body, marginTop: 36 }}>Videos</div>

    {/* projects list */}
    <div style={{ marginTop: 20, border: `1px solid ${V.border}`, borderRadius: 12, overflow: 'hidden', background: V.surface, boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
      {PROJECTS.map((p, i) => <ProjectRow key={p.name} p={p} last={i === PROJECTS.length - 1} />)}
    </div>
  </Shell>
);

// ── Clip editor modals (shared layout) ───────────────────────────────────────

const TRANSCRIPT = `Realment, a China està fent les coses més que occidentes, i tinc una lista per a què tu ens diràs si sí o si no. I anirem a por ella. Claudi, en aquesta lista, te voy diciendo sectores i tu me dices si a China ja ha adelantat a Occidente, ¿vale? Una, coches eléctricos. Hombre, això està claríssim, tan clar està, que la pregunta per acidentes si devem us olvidarnos i, por una cosa, a fabricar o a pensar, la siguiente generació de coches, que no se han eléctric o si no. Baterias. També, aunque aquí, quizá pudeu haver revolucions de alguna forma de distintas baterías, però, ara mismo, las baterías que están en cualquier... sobretot en un coche, pero también otras son China. Trenes. Mira aquí, España tenía una posición, era el país que tenía marlinias de`;

const VideoPane: React.FC<{ label: string; tone: 'dark' | 'warm' }> = ({ label, tone }) => (
  <div style={{ flex: 1 }}>
    <div style={{ fontFamily: SANS, fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: V.body, marginBottom: 10 }}>{label}</div>
    <div style={{
      position: 'relative', aspectRatio: '16 / 11', borderRadius: 6, overflow: 'hidden',
      background: tone === 'dark'
        ? 'linear-gradient(135deg,#1c1c22 0%,#2b2b33 60%,#15151a 100%)'
        : 'linear-gradient(135deg,#262a30 0%,#3a4048 60%,#1a1d22 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <span style={{ position: 'absolute', top: 12, left: 14, fontFamily: SANS, fontSize: 12, fontWeight: 800, color: 'rgba(255,255,255,0.8)' }}>LFDE</span>
      <div style={{ width: 54, height: 54, borderRadius: '50%', background: 'rgba(255,255,255,0.92)', color: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingLeft: 4 }}>
        <IconPlayTri size={24} />
      </div>
    </div>
  </div>
);

const FilmstripTimeline: React.FC<{ dur: string; out: string }> = ({ dur, out }) => (
  <div style={{ marginTop: 22 }}>
    <div style={{ position: 'relative', height: 60, borderRadius: 4, overflow: 'hidden', display: 'flex', border: `1px solid ${V.border}` }}>
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} style={{ flex: 1, background: i % 2 ? 'linear-gradient(135deg,#26262e,#15151a)' : 'linear-gradient(135deg,#2e2e36,#1c1c22)', borderRight: i < 8 ? '1px solid rgba(255,255,255,0.06)' : 'none' }} />
      ))}
      {/* selection region (≈ first 5%) */}
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '5%', background: 'rgba(22,163,74,0.18)', borderRight: `3px solid ${V.out}`, borderLeft: `3px solid ${V.in}` }} />
    </div>
    {/* ruler */}
    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontFamily: MONO, fontSize: 12, color: V.muted }}>
      {['0:00', '2:48', '5:37', '8:25', '11:14', '14:02', '16:51'].map(t => <span key={t}>{t}</span>)}
    </div>
    {/* in / dur / out */}
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}>
      <span style={{ fontFamily: SANS, fontSize: 14, fontWeight: 700, color: V.in }}>IN 0:00</span>
      <span style={{ fontFamily: SANS, fontSize: 16, fontWeight: 600, color: V.ink }}>Duración: {dur}</span>
      <span style={{ fontFamily: SANS, fontSize: 14, fontWeight: 700, color: V.out }}>OUT {out}</span>
    </div>
  </div>
);

const TimeBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{
    minWidth: 48, height: 50, border: `1px solid ${V.borderStrong}`, borderRadius: RADIUS,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: MONO, fontSize: 19, fontWeight: 700, color: V.ink, padding: '0 10px',
  }}>{children}</div>
);

const TimeGroup: React.FC<{ label: string; color: string; mm: string; ss: string; ms: string }> = ({ label, color, mm, ss, ms }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <span style={{ fontFamily: SANS, fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color }}>{label}</span>
    <TimeBox>{mm}</TimeBox><span style={{ fontWeight: 700, color: V.muted }}>:</span>
    <TimeBox>{ss}</TimeBox><span style={{ fontWeight: 700, color: V.muted }}>.</span>
    <TimeBox>{ms}</TimeBox>
  </div>
);

const ClipModal: React.FC<{ mode: 'edit' | 'manual'; clean?: boolean }> = ({ mode, clean }) => {
  const isEdit = mode === 'edit';
  const dur = isEdit ? '0:47' : '0:30';
  const out = isEdit ? '0:47' : '0:30';
  const finMs = isEdit ? '540' : '000';
  const finSs = isEdit ? '47' : '30';
  return (
    // Self-contained 100vh backdrop (NOT position:fixed over a tall page — the
    // capture engine drops fixed overlays sitting on a long scroll body).
    // `clean`: no dim, transparent bg — for portfolio image compositing.
    <div style={{ position: 'relative', minHeight: '100vh', background: clean ? 'transparent' : V.page, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: clean ? 0 : '40px 24px' }}>
      {!clean && <div style={{ position: 'absolute', inset: 0, background: 'rgba(30,30,30,0.55)' }} />}
      <div style={{ position: 'relative' }}>
        <div style={{ width: 1280, maxWidth: '100%', background: V.surface, borderRadius: 10, boxShadow: '0 24px 70px rgba(0,0,0,0.30)', fontFamily: SANS }}>
          {/* header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '28px 32px 0' }}>
            {isEdit ? (
              <h2 style={{ margin: 0, fontFamily: SANS, fontSize: 24, fontWeight: 800, color: V.ink, letterSpacing: '-0.02em' }}>China lidera sectores clave</h2>
            ) : (
              <div style={{ display: 'flex', gap: 14, flex: 1 }}>
                <div style={{ flex: 1, height: 50, border: `1px solid ${V.border}`, borderRadius: 6, display: 'flex', alignItems: 'center', padding: '0 16px', fontFamily: SANS, fontSize: 16, color: V.muted }}>Título del clip</div>
                <div style={{ flex: 1, height: 50, border: `1px solid ${V.border}`, borderRadius: 6, display: 'flex', alignItems: 'center', padding: '0 16px', fontFamily: SANS, fontSize: 16, color: V.muted }}>Gancho (opcional)</div>
              </div>
            )}
            <span style={{ color: V.body, cursor: 'pointer', display: 'flex', flexShrink: 0 }}><IconClose /></span>
          </div>

          {/* body */}
          <div style={{ display: 'grid', gridTemplateColumns: '420px 1fr', gap: 36, padding: '24px 32px 0' }}>
            {/* transcript */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span style={{ fontFamily: SANS, fontSize: 18, fontWeight: 700, color: V.ink }}>Transcripción</span>
                <span style={{ ...vBtnOutline, height: 32, fontSize: 12, padding: '0 14px', letterSpacing: '0.06em' }}>Inicio</span>
                <span style={{ ...vBtnOutline, height: 32, fontSize: 12, padding: '0 14px', letterSpacing: '0.06em' }}>Fin</span>
              </div>
              <p style={{ margin: '20px 0 0', fontFamily: SANS, fontSize: 15, lineHeight: 2, color: V.ink, textAlign: 'justify' }}>
                {isEdit && <span style={{ background: V.yellow, padding: '1px 2px' }}>Realment,</span>}
                <span style={{ background: V.fill }}>{isEdit ? TRANSCRIPT.slice(10) : TRANSCRIPT}</span>
              </p>
            </div>

            {/* preview + timeline */}
            <div>
              <div style={{ display: 'flex', gap: 24 }}>
                <VideoPane label="Clip" tone="dark" />
                <VideoPane label="Original" tone="warm" />
              </div>
              <FilmstripTimeline dur={dur} out={out} />
              {/* controls */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, marginTop: 22 }}>
                <TimeGroup label="Inicio" color={V.in} mm="00" ss="00" ms="000" />
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: V.black, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingLeft: 3, flexShrink: 0 }}>
                  <IconPlayTri size={26} />
                </div>
                <TimeGroup label="Fin" color={V.out} mm="00" ss={finSs} ms={finMs} />
              </div>
            </div>
          </div>

          {/* footer */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 16, padding: '28px 32px 28px' }}>
            <button style={vBtnGhost}>Cancelar</button>
            <button style={vBtnPrimary}>{isEdit ? 'Guardar cambios' : 'Crear clip'}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── Router ──────────────────────────────────────────────────────────────────

export const ProductionTool: React.FC<{ screen: string }> = ({ screen }) => {
  // V1 redesign screens ("AI Clip Master") — Kike's polished pass.
  if (screen === 'prod-home') return <LibraryHomeV1 />;
  if (screen === 'prod-results') return <ResultsScreen />;
  if (screen === 'prod-clip-editor') return <ClipModal mode="edit" />;
  if (screen === 'prod-clip-manual') return <ClipModal mode="manual" />;
  if (screen === 'prod-clip-editor-clean') return <ClipModal mode="edit" clean />;
  if (screen === 'prod-clip-manual-clean') return <ClipModal mode="manual" clean />;

  // Original production-look screens (El Confidencial serif chrome).
  return (
    <div style={{ minHeight: '100vh', background: C.surface }}>
      <Header />
      {screen === 'prod-detail' ? <DetailScreen /> : <LibraryScreen />}
      {screen === 'prod-upload-auto' && <UploadModal mode="auto" hasFile={false} />}
      {screen === 'prod-upload-custom' && <UploadModal mode="custom" hasFile />}
      {screen === 'prod-upload-custom-empty' && <UploadModal mode="custom" hasFile={false} />}
    </div>
  );
};

export default ProductionTool;
