import { JSX } from 'react';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import { CssBaseline } from '@mui/material';

import { useRestoreConnection } from 'modules/auth';
import { QueryLoading } from 'modules/common/components/QueryLoading';
import { useScrollToTop } from 'modules/common/hooks/useScrollToTop';
import { useLocaleInit } from 'modules/i18n';
import { CustomizedSnackbarProvider } from 'modules/notifications';
import { ColorMode } from 'modules/themes/ColorMode';

interface IAppBaseProps {
  children: JSX.Element;
}

export const muiCache = createCache({
  key: 'mui',
});

export function AppBase({ children }: IAppBaseProps): JSX.Element {
  useScrollToTop();

  const { isLocaleReady } = useLocaleInit();
  const isProviderConnectionAttempted = useRestoreConnection();

  return (
    <CacheProvider value={muiCache}>
      <ColorMode>
        <CssBaseline />

        <CustomizedSnackbarProvider />

        {isLocaleReady && isProviderConnectionAttempted ? (
          children
        ) : (
          <QueryLoading />
        )}
      </ColorMode>
    </CacheProvider>
  );
}
