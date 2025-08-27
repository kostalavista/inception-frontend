import React, { ReactNode } from 'react';

import { getIsReactSnap } from 'modules/common/utils/getIsReactSnap';

interface INoReactSnapProps {
  children?: ReactNode;
  fallback?: ReactNode;
}

/**
 * Almost the same as [NoSsr](https://material-ui.com/components/no-ssr/#no-ssr)
 * from [MUI](https://material-ui.com) but for
 * [react-snap](https://github.com/stereobooster/react-snap)
 */
export function NoReactSnap({
  children,
  fallback,
}: INoReactSnapProps): JSX.Element | null {
  const isReactSnap = getIsReactSnap();

  if (isReactSnap && fallback) {
    // eslint-disable-next-line react/jsx-no-useless-fragment
    return <>{fallback}</>;
  }

  if (isReactSnap) {
    return null;
  }
  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{children}</>;
}
