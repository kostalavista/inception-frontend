import { lazy, Suspense } from 'react';
import { Route } from 'react-router-dom';

import { QueryLoading } from 'modules/common/components/QueryLoading';
import { t } from 'modules/i18n';
import { DefaultLayout } from 'modules/layout';

import { dashboardRouteConfig } from './dashboardRouteConfig';

const ClaimStatus = lazy(() =>
  import('./screens/ClaimStatus').then(({ ClaimStatus }) => ({
    default: ClaimStatus,
  })),
);

const Portfolio = lazy(() =>
  import('./screens/Portfolio').then(({ Portfolio }) => ({
    default: Portfolio,
  })),
);

export function getDashboardRoutes(): JSX.Element {
  return (
    <>
      <Route
        element={
          <DefaultLayout pageTitle={t('navigation.portfolio')}>
            <Suspense fallback={<QueryLoading />}>
              <Portfolio />
            </Suspense>
          </DefaultLayout>
        }
        path={dashboardRouteConfig.portfolio.path}
      />

      <Route
        element={
          <DefaultLayout pageTitle={t('page-title.claim-status')}>
            <Suspense fallback={<QueryLoading />}>
              <ClaimStatus />
            </Suspense>
          </DefaultLayout>
        }
        path={dashboardRouteConfig.claimStatus.path}
      />
    </>
  );
}
