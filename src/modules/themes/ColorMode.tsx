import { PropsWithChildren, useMemo, useState } from 'react';
import { PaletteMode, ThemeProvider, useMediaQuery } from '@mui/material';

import { ColorModeContext } from './ColorModeContext';
import { PALETTE_MODE_KEY } from './const';
import { darkTheme } from './darkTheme';
import { lightTheme } from './lightTheme';

export function ColorMode({ children }: PropsWithChildren): JSX.Element {
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
  const savedColorMode = localStorage.getItem(PALETTE_MODE_KEY);

  const isDarkModeDefault =
    (prefersDarkMode && savedColorMode !== 'light') ||
    savedColorMode === 'dark';

  const [colorMode, setColorMode] = useState<PaletteMode>(
    isDarkModeDefault ? 'dark' : 'light',
  );

  const theme = useMemo(
    () => (colorMode === 'light' ? lightTheme : darkTheme),
    [colorMode],
  );

  const toggleColorMode = () => {
    setColorMode(value => {
      const newValue = value === 'light' ? 'dark' : 'light';

      localStorage.setItem(PALETTE_MODE_KEY, newValue);

      return newValue;
    });
  };

  const contextValue = useMemo(
    () => ({ colorMode, toggleColorMode, theme }),
    [colorMode, theme],
  );

  return (
    <ColorModeContext.Provider value={contextValue}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ColorModeContext.Provider>
  );
}
