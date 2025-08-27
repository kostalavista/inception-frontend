import React, { createContext, useContext, useMemo } from 'react';
import { type Cookie3Analytics } from '@cookie3/analytics';

import { IS_PROD } from '../const';

export interface ProviderProps {
  children?: React.ReactNode;
  value: Cookie3Analytics;
}

const Cookie3Context = createContext<Cookie3Analytics | undefined>(undefined);

export function Cookie3Provider({
  children,
  value,
}: ProviderProps): JSX.Element | null {
  const contextValue = useMemo(() => (IS_PROD ? value : undefined), [value]);

  return (
    <Cookie3Context.Provider value={contextValue}>
      {children}
    </Cookie3Context.Provider>
  );
}

export const useCookie3 = (): Cookie3Analytics | undefined => {
  const context = useContext(Cookie3Context);

  return context;
};
