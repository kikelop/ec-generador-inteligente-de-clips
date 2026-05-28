import { createTheme } from '@mui/material/styles';

// ──────────────────────────────────────────────────────────────────────────
// Visual polish — aligned to kikelopez.es portfolio palette
// Neutral white/grey canvas, pure-black ink, bright orange accent (#FF4921),
// heavy display type, generous radii, soft neutral shadows.
// Still real MUI components underneath.
// ──────────────────────────────────────────────────────────────────────────

const ORANGE = '#FF4921';        // portfolio --color-accent
const ORANGE_HOVER = '#FF6A40';
const ORANGE_DARK = '#E63D18';
const ORANGE_TINT = '#FFE9E3';
const PAPER = '#F9F9F9';         // portfolio --color-bg-muted (canvas)
const SURFACE = '#FFFFFF';       // portfolio --color-bg
const INK = '#000000';           // portfolio --color-text-primary
const INK_SOFT = '#555555';      // portfolio --color-text-body
const INK_MUTED = '#999999';     // portfolio --color-text-muted
const BORDER = '#E5E5E5';        // portfolio --color-border
const BORDER_STRONG = '#D4D4D4';

// Soft, diffuse, neutral shadows
const shadowSm = '0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.04)';
const shadowMd = '0 6px 18px rgba(0,0,0,0.07), 0 2px 6px rgba(0,0,0,0.04)';
const shadowLg = '0 18px 48px rgba(0,0,0,0.12), 0 6px 16px rgba(0,0,0,0.06)';

// Orange is reserved for the single primary action ("Nuevo análisis").
// Import these in that button only — everything else stays neutral (black/grey).
export const ACCENT = ORANGE;
export const ACCENT_HOVER = ORANGE_HOVER;

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: INK,
      light: '#F0F0F0',
      dark: '#000000',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: INK_SOFT,
      light: '#F0F0F0',
      dark: INK,
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#D14B2C',
      light: '#FBE6DF',
      contrastText: '#FFFFFF',
    },
    warning: {
      main: ORANGE,
      light: ORANGE_TINT,
    },
    success: {
      main: '#3C7A4E',
      light: '#E6F0E8',
    },
    background: {
      default: PAPER,
      paper: SURFACE,
    },
    text: {
      primary: INK,
      secondary: INK_SOFT,
    },
    divider: BORDER,
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Inter", "Helvetica Neue", "Arial", sans-serif',
    h1: { fontWeight: 900, fontSize: '3.25rem', lineHeight: 1.02, letterSpacing: '-0.03em' },
    h2: { fontWeight: 900, fontSize: '2.5rem', lineHeight: 1.05, letterSpacing: '-0.025em' },
    h3: { fontWeight: 800, fontSize: '2rem', lineHeight: 1.1, letterSpacing: '-0.02em' },
    h4: { fontWeight: 800, fontSize: '1.5rem', lineHeight: 1.2, letterSpacing: '-0.015em' },
    h5: { fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.01em' },
    h6: { fontWeight: 700, fontSize: '1.0625rem', letterSpacing: '-0.005em' },
    subtitle1: { fontWeight: 700, fontSize: '0.9375rem' },
    subtitle2: { fontWeight: 700, fontSize: '0.8125rem' },
    body1: { fontSize: '0.9375rem', lineHeight: 1.6 },
    body2: { fontSize: '0.8125rem', lineHeight: 1.55 },
    overline: {
      fontWeight: 800,
      fontSize: '0.6875rem',
      letterSpacing: '0.12em',
      lineHeight: 1.6,
    },
    button: {
      fontWeight: 700,
      textTransform: 'none',
      letterSpacing: '0em',
    },
    caption: { fontSize: '0.75rem', color: INK_MUTED },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: PAPER },
        '*::-webkit-scrollbar': { width: 8, height: 8 },
        '*::-webkit-scrollbar-track': { background: 'transparent' },
        '*::-webkit-scrollbar-thumb': {
          background: 'rgba(0,0,0,0.18)',
          borderRadius: 4,
        },
        '*::-webkit-scrollbar-thumb:hover': {
          background: 'rgba(0,0,0,0.28)',
        },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'inherit' },
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255,255,255,0.85)',
          backdropFilter: 'saturate(180%) blur(8px)',
          boxShadow: 'none',
          borderBottom: `1px solid ${BORDER}`,
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 10,
          fontWeight: 700,
          padding: '9px 20px',
          letterSpacing: '0em',
          fontSize: '0.875rem',
        },
        sizeLarge: { padding: '13px 28px', fontSize: '0.9375rem', borderRadius: 12 },
        sizeSmall: { padding: '5px 14px', fontSize: '0.8125rem', borderRadius: 8 },
        contained: {
          boxShadow: shadowSm,
          '&:hover': {
            backgroundColor: '#222222',
            boxShadow: shadowMd,
          },
          '&.Mui-disabled': {
            backgroundColor: '#E0E0E0',
            color: '#FFFFFF',
          },
        },
        outlined: {
          borderColor: BORDER_STRONG,
          color: INK,
          '&:hover': { borderColor: INK, backgroundColor: 'rgba(0,0,0,0.03)' },
        },
        text: {
          '&:hover': { backgroundColor: 'rgba(0,0,0,0.04)' },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: '50%',
          '&:hover': { backgroundColor: 'rgba(0,0,0,0.05)' },
        },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: `1px solid ${BORDER}`,
          boxShadow: shadowSm,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 700,
          fontSize: '0.75rem',
          height: 28,
        },
        filledPrimary: {
          backgroundColor: INK,
          color: '#FFFFFF',
        },
        outlined: {
          borderColor: BORDER_STRONG,
          color: INK,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 20,
          padding: 4,
          boxShadow: shadowLg,
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: { fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.01em' },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRadius: 0,
          borderLeft: `1px solid ${BORDER}`,
          boxShadow: '-12px 0 48px rgba(0,0,0,0.06)',
        },
      },
    },
    MuiFab: {
      styleOverrides: {
        root: {
          borderRadius: '50%',
          fontWeight: 700,
          textTransform: 'none',
          boxShadow: shadowMd,
          '&:hover': { boxShadow: shadowLg },
        },
        extended: { borderRadius: 999, paddingLeft: 22, paddingRight: 22 },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          height: 6,
          backgroundColor: 'rgba(0,0,0,0.08)',
        },
        bar: { borderRadius: 999 },
      },
    },
    MuiSkeleton: {
      defaultProps: { animation: 'wave' },
      styleOverrides: {
        root: { borderRadius: 8, backgroundColor: 'rgba(0,0,0,0.06)' },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined', size: 'small' },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
            backgroundColor: SURFACE,
            '& fieldset': { borderColor: BORDER_STRONG },
            '&:hover fieldset': { borderColor: INK_SOFT },
            '&.Mui-focused fieldset': {
              borderColor: INK,
              borderWidth: 2,
            },
          },
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          borderRadius: '10px !important',
          textTransform: 'none',
          fontWeight: 700,
          fontSize: '0.8125rem',
          padding: '6px 16px',
          color: INK,
          border: `1px solid ${BORDER_STRONG} !important`,
          '&.Mui-selected': {
            backgroundColor: INK,
            color: '#FFFFFF',
            '&:hover': { backgroundColor: '#222222' },
          },
        },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          gap: 6,
          flexWrap: 'wrap',
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: { minHeight: 44 },
        indicator: { borderRadius: 999, height: 3, backgroundColor: INK },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 700,
          fontSize: '0.875rem',
          minHeight: 44,
          color: INK_SOFT,
          '&.Mui-selected': { color: INK },
        },
      },
    },
    MuiAccordion: {
      defaultProps: { disableGutters: true, elevation: 0 },
      styleOverrides: {
        root: {
          border: 'none',
          '&:before': { display: 'none' },
          backgroundColor: 'transparent',
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: { padding: 0, minHeight: 'unset' },
        content: { margin: '8px 0' },
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: { padding: '8px 0 0 0' },
      },
    },
    MuiSlider: {
      styleOverrides: {
        root: { color: INK },
        thumb: {
          width: 16,
          height: 16,
          boxShadow: shadowSm,
          '&:hover, &.Mui-focusVisible': {
            boxShadow: `0 0 0 8px rgba(0,0,0,0.10)`,
          },
        },
        rail: { borderRadius: 999, height: 6, backgroundColor: 'rgba(0,0,0,0.1)' },
        track: { borderRadius: 999, height: 6, border: 'none' },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 12, fontWeight: 600 },
        standardWarning: { backgroundColor: ORANGE_TINT, color: ORANGE_DARK },
        standardError: { backgroundColor: '#FBE6DF', color: '#A8371C' },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: INK,
          borderRadius: 8,
          fontSize: '0.75rem',
          fontWeight: 600,
          padding: '6px 10px',
        },
      },
    },
  },
});
