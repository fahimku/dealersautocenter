import { createTheme } from '@mui/material/styles'

const fontStack = '"Source Sans 3", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'

/** Primary actions: strong blue, white text — WCAG AA+ on large buttons */
const primaryMain = '#1d4ed8'
const primaryDark = '#1e40af'
const primaryLight = '#3b82f6'

export const appTheme = createTheme({
  typography: {
    fontFamily: fontStack,
    fontWeightRegular: 400,
    fontWeightMedium: 600,
    fontWeightBold: 700,
  },
  palette: {
    mode: 'light',
    primary: {
      main: primaryMain,
      dark: primaryDark,
      light: primaryLight,
      contrastText: '#ffffff',
    },
    error: {
      main: '#b91c1c',
      contrastText: '#ffffff',
    },
    text: {
      primary: '#0f172a',
      secondary: '#475569',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          fontFamily: fontStack,
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 10,
        },
        containedPrimary: {
          backgroundColor: primaryMain,
          color: '#ffffff',
          '&:hover': {
            backgroundColor: primaryDark,
          },
          '&:focus-visible': {
            outline: '3px solid rgba(29, 78, 216, 0.45)',
            outlineOffset: 2,
          },
        },
        outlinedPrimary: {
          borderColor: primaryMain,
          color: primaryMain,
          borderWidth: 2,
          '&:hover': {
            borderWidth: 2,
            borderColor: primaryDark,
            backgroundColor: 'rgba(29, 78, 216, 0.06)',
            color: primaryDark,
          },
        },
      },
    },
  },
})
