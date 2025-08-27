import { useContext } from 'react';

import { ColorModeContext, IColorModeContextValue } from '../ColorModeContext';

export const useColorMode = (): IColorModeContextValue => {
  const context = useContext(ColorModeContext);

  if (!context) {
    throw new Error();
  }

  return context;
};
