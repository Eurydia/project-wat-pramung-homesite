import type { getRouter } from '../router'

declare module '@mui/material/styles' {
  interface Palette {
    surface: {
      section: string
      schedule: string
      photo: string
      photoWarm: string
    }
  }

  interface PaletteOptions {
    surface?: Palette['surface']
  }
}
