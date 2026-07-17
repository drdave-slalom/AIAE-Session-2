import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#0d0d2b',
      paper:   '#1a1a3e',
    },
    primary: {
      main: '#ff2d78',
    },
    secondary: {
      main: '#00f5ff',
    },
    error: {
      main: '#ff4444',
    },
    success: {
      main: '#39ff14',
    },
    text: {
      primary:   '#ffffff',
      secondary: '#c0b3e8',
    },
  },
  typography: {
    fontFamily: '"Roboto Mono", "Share Tech Mono", monospace',
    h1: { fontFamily: '"Orbitron", sans-serif' },
    h2: { fontFamily: '"Orbitron", sans-serif' },
    h3: { fontFamily: '"Orbitron", sans-serif' },
    h4: { fontFamily: '"Orbitron", sans-serif' },
    h5: { fontFamily: '"Orbitron", sans-serif' },
    h6: { fontFamily: '"Orbitron", sans-serif' },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius:  '50px',
          textTransform: 'none',
          fontWeight:    600,
        },
        containedPrimary: {
          boxShadow: '0 0 10px #ff2d78, 0 0 20px #ff2d78',
          '&:hover': {
            boxShadow: '0 0 16px #ff2d78, 0 0 32px #ff2d78',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#1a1a3e',
          transition:      'box-shadow 0.2s ease',
          '&:hover': {
            boxShadow: '0 0 12px #bc00ff',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#ff2d78',
            boxShadow:   '0 0 6px #ff2d78',
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: '#bc00ff',
          '&.Mui-checked': {
            color: '#ff2d78',
          },
        },
      },
    },
  },
});

export default theme;
