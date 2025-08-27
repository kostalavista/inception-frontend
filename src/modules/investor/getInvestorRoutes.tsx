import { JSX, lazy, Suspense } from 'react';
import { Route } from 'react-router-dom';
import { createRouteConfig } from '@ankr.com/utils';

import { QueryLoading } from 'modules/common/components/QueryLoading';
import { ROOT_PATH } from 'modules/common/const';
import { t } from 'modules/i18n';
import { DefaultLayout } from 'modules/layout';

const ROOT = `${ROOT_PATH}investor/`;

export const investorRouteConfig = createRouteConfig(
  {
    auth: {
      path: `${ROOT}auth/`,
      generatePath: () => `${ROOT}auth/`,
    },
  },
  ROOT,
);

const Auth = lazy(() =>
  import('./screens/Auth').then(({ Auth }) => ({
    default: Auth,
  })),
);

export function getInvestorRoutes(): JSX.Element {
  return (
    <Route
      element={
        <DefaultLayout pageTitle={t('navigation.investor-auth')}>
          <Suspense fallback={<QueryLoading />}>
            <Auth />
          </Suspense>
        </DefaultLayout>
      }
      path={investorRouteConfig.auth.path}
    />
  );
}
