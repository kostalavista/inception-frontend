import { JSX, lazy, Suspense } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Route } from 'react-router-dom';

import { ReactComponent as RestakingIcon } from 'assets/icons/restaking.svg';
import { QueryLoading } from 'modules/common/components/QueryLoading';
import { t } from 'modules/i18n';
import { AppModeLayout, DefaultLayout } from 'modules/layout';
import { selectAppMode } from 'modules/layout/store/appMode';

import { restakingRouteConfig } from './restakingRouteConfig';

const RestakingList = lazy(() =>
  import('./screens/RestakingList').then(({ RestakingList }) => ({
    default: RestakingList,
  })),
);

const RestakeStatus = lazy(() =>
  import('./screens/RestakeStatus').then(({ RestakeStatus }) => ({
    default: RestakeStatus,
  })),
);

const Restake = lazy(() =>
  import('./screens/Restake').then(({ Restake }) => ({
    default: Restake,
  })),
);

export function getRestakingRoutes(): JSX.Element {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { isAdvanced } = useSelector(selectAppMode);

  return (
    <>
      <Route
        element={
          <DefaultLayout pageTitle={t('navigation.restaking')}>
            <Suspense fallback={<QueryLoading />}>
              {isAdvanced ? (
                <RestakingList />
              ) : (
                <Navigate
                  replace
                  to={restakingRouteConfig.restake.generatePath()}
                />
              )}
            </Suspense>
          </DefaultLayout>
        }
        path={restakingRouteConfig.restaking.path}
      />

      <Route
        element={
          <DefaultLayout pageTitle={t('navigation.restaking')}>
            <Suspense fallback={<QueryLoading />}>
              <AppModeLayout
                redirectToRestaking
                icon={RestakingIcon}
                title={t('navigation.restaking')}
              >
                <Restake />
              </AppModeLayout>
            </Suspense>
          </DefaultLayout>
        }
        path={restakingRouteConfig.restake.path}
      />

      <Route
        element={
          <DefaultLayout pageTitle={t('navigation.restaking')}>
            <Suspense fallback={<QueryLoading />}>
              <RestakeStatus />
            </Suspense>
          </DefaultLayout>
        }
        path={restakingRouteConfig.restakeStatus.path}
      />
    </>
  );
}
