import { JSX, lazy, Suspense } from 'react';
import { Route } from 'react-router-dom';
import { createRouteConfig } from '@ankr.com/utils';

import { QueryLoading } from 'modules/common/components/QueryLoading';
import { ROOT_PATH } from 'modules/common/const';
import { t } from 'modules/i18n';
import { DefaultLayout } from 'modules/layout';

const ROOT = `${ROOT_PATH}referral/`;

export const referralRouteConfig = createRouteConfig(
  {
    referral: {
      path: ROOT,
      generatePath: () => ROOT,
    },
  },
  ROOT,
);

const Referral = lazy(() =>
  import('./screens/Referral').then(({ Referral }) => ({
    default: Referral,
  })),
);

export function getReferralRoutes(): JSX.Element {
  return (
    <Route
      element={
        <DefaultLayout pageTitle={t('navigation.referral')}>
          <Suspense fallback={<QueryLoading />}>
            <Referral />
          </Suspense>
        </DefaultLayout>
      }
      path={referralRouteConfig.referral.path}
    />
  );
}
