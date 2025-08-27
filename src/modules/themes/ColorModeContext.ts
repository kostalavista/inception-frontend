import { createContext } from 'react';
import { PaletteMode, Theme } from '@mui/material';

export interface IColorModeContextValue {
  colorMode: PaletteMode;
  theme: Theme;
  toggleColorMode: () => void;
}

export const ColorModeContext = createContext<
  IColorModeContextValue | undefined
>(undefined);
