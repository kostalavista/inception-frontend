import { ReactNode } from 'react';

import { useProviderConnect } from 'modules/auth/hooks/useProviderConnect';

interface IConnectedProps {
  children: ReactNode;
}

/**
 * Renders `children` only if user is connected
 */
export function Connected({ children }: IConnectedProps): JSX.Element | null {
  const { isConnected } = useProviderConnect();

  if (isConnected) {
    // eslint-disable-next-line react/jsx-no-useless-fragment
    return <>{children}</>;
  }

  return null;
}
