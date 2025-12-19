import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  direction: 'rtl',
  typography: {
    fontFamily: 'Heebo, Rubik, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
    h1: { fontWeight: 800, letterSpacing: 0.2 },
    h2: { fontWeight: 800, letterSpacing: 0.1 },
    h3: { fontWeight: 700 },
    subtitle1: { color: '#C6C9D6' },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  palette: {
    mode: 'light',
    primary: {
      main: '#6C5CE7', // Purple
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#00C4B3', // Teal accent
    },
    background: {
      default: '#0F1020',
      paper: '#12132B',
    },
    text: {
      primary: '#F4F6FA',
      secondary: '#C6C9D6',
    },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 12, paddingInline: 20, paddingBlock: 12 },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { borderColor: 'rgba(255,255,255,0.08)' } },
    },
    MuiContainer: {
      defaultProps: { maxWidth: 'lg' },
    },
  },
})

export default theme
