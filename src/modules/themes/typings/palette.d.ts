import {
  Palette as MuiPalette,
  PaletteOptions as MuiPaletteOptions,
} from '@mui/material';

interface IGrey {
  300: string;
  400: string;
  500: string;
  700: string;
  850: string;
  900: string;
}

interface IOrange {
  500: string;
}

declare module '@mui/material' {
  interface Palette extends MuiPalette {
    orange: IOrange;
    customGrey: IGrey;
  }

  interface PaletteOptions extends MuiPaletteOptions {
    orange: IOrange;
    customGrey: IGrey;
  }
}
