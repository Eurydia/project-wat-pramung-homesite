import '@fontsource-variable/noto-serif-thai'
import '@fontsource-variable/anuphan'
import '@fontsource/sarabun/400.css'
import '@fontsource/sarabun/500.css'
import type { PropsWithChildren } from 'react'
import { CacheProvider } from '@emotion/react'
import createCache from '@emotion/cache'
import { ThemeProvider, CssBaseline, createTheme } from '@mui/material'

const headingFont = "'Noto Serif Thai Variable', serif"
const readingFont = "'Sarabun', sans-serif"
const interfaceFont = "'Anuphan Variable', sans-serif"
const cache = createCache({ key: 'css' })

const theme = createTheme({
  focusVisible: { outlineWidth: 2, outlineOffset: 6 },
  typography: {
    fontFamily: readingFont,
    h1: {
      fontFamily: headingFont,
      fontSize: 'clamp(2.25rem, 5vw, 4.2rem)',
      fontWeight: 500,
      lineHeight: 1.65,
      letterSpacing: '-0.05em',
    },
    h2: {
      fontFamily: headingFont,
      fontSize: 'clamp(1.8rem, 2.8vw, 2.75rem)',
      fontWeight: 500,
      lineHeight: 1.7,
      letterSpacing: '-0.035em',
    },
    h3: { fontFamily: headingFont, fontWeight: 400, lineHeight: 1.8 },
    h4: { fontFamily: headingFont, fontWeight: 400, lineHeight: 1.8 },
    h5: { fontFamily: headingFont, fontWeight: 400, lineHeight: 1.8 },
    h6: { fontFamily: headingFont, fontWeight: 400, lineHeight: 1.8 },
    body1: { fontFamily: readingFont, fontSize: '1.0625rem', lineHeight: 2 },
    body2: { fontFamily: readingFont, fontSize: '1rem', lineHeight: 1.95 },
    subtitle1: { fontFamily: interfaceFont, lineHeight: 1.8 },
    subtitle2: { fontFamily: interfaceFont, lineHeight: 1.8 },
    button: {
      fontFamily: interfaceFont,
      fontWeight: 400,
      lineHeight: 1.8,
      textTransform: 'none',
    },
    caption: {
      fontFamily: interfaceFont,
      fontSize: '0.8125rem',
      lineHeight: 1.8,
    },
    overline: {
      fontFamily: interfaceFont,
      fontSize: '0.875rem',
      fontWeight: 500,
      lineHeight: 1.8,
      textTransform: 'none',
    },
  },
  palette: {
    background: { default: '#faf9f5' },
    text: { primary: '#283c31', secondary: '#5c625a' },
    primary: { main: '#283c31' },
    secondary: { main: '#846337' },
    divider: '#dcded3',
    surface: {
      section: '#f0f1e9',
      schedule: '#eaf0e5',
      photo: '#e5e8dd',
      photoWarm: '#e9e5db',
    },
  },
  components: {
    MuiButtonBase: {
      defaultProps: { disableTouchRipple: true },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 0,
          boxShadow: 'none',
          fontFamily: interfaceFont,
          textTransform: 'none',
        },
      },
    },
  },
})

export const AppThemeProvider = ({ children }: PropsWithChildren) => {
  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </CacheProvider>
  )
}
