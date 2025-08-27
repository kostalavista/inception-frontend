import { JSX, lazy, Suspense } from 'react';
import { Route } from 'react-router-dom';
import { createRouteConfig } from '@ankr.com/utils';

import { ConnectionGuard } from 'modules/auth';
import { QueryLoading } from 'modules/common/components/QueryLoading';
import { ROOT_PATH } from 'modules/common/const';
import { DefaultLayout } from 'modules/layout';

const ROOT = `${ROOT_PATH}dev/`;

export const devRouteConfig = createRouteConfig(
  {
    dev: {
      path: ROOT,
      generatePath: () => ROOT,
    },
  },
  ROOT,
);

const DevPage = lazy(() =>
  import('./screens/DevPage').then(({ DevPage }) => ({
    default: DevPage,
  })),
);

export function getDevRoutes(): JSX.Element {
  return (
    <Route
      element={
        <DefaultLayout pageTitle="Dev page">
          <ConnectionGuard>
            <Suspense fallback={<QueryLoading />}>
              <DevPage />
            </Suspense>
          </ConnectionGuard>
        </DefaultLayout>
      }
      path={devRouteConfig.root}
    />
  );
}
