import { JSX } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Route, Routes } from 'react-router-dom';

import { useMetaCRM } from 'modules/auth';
import { getBridgeRoutes } from 'modules/bridge';
import { PageNotFound } from 'modules/common/components/PageNotFound';
import { IS_LOCAL, ROOT_PATH } from 'modules/common/const';
import { getDashboardRoutes } from 'modules/dashboard';
import { getDefiRoutes } from 'modules/defi';
import { getDevRoutes } from 'modules/dev';
import { getInvestorRoutes } from 'modules/investor';
import { DefaultLayout } from 'modules/layout';
import { selectAppMode } from 'modules/layout/store/appMode';
import { getReferralRoutes } from 'modules/referral';
import { getRestakingRoutes, restakingRouteConfig } from 'modules/restaking';
import { getUnstakingRoutes } from 'modules/unstaking';

export function AppRoutes(): JSX.Element {
  useMetaCRM();

  const { isAdvanced } = useSelector(selectAppMode);

  const indexRoute = isAdvanced
    ? restakingRouteConfig.restaking.generatePath()
    : restakingRouteConfig.restake.generatePath();

  return (
    <Routes>
      <Route element={<Navigate replace to={indexRoute} />} path={ROOT_PATH} />

      {getDashboardRoutes()}

      {getRestakingRoutes()}

      {getUnstakingRoutes()}

      {getDefiRoutes()}

      {getReferralRoutes()}

      {getBridgeRoutes()}

      {getInvestorRoutes()}

      {IS_LOCAL && getDevRoutes()}

      <Route
        element={
          <DefaultLayout>
            <PageNotFound />
          </DefaultLayout>
        }
        path="*"
      />
    </Routes>
  );
}
