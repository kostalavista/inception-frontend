import { JSX, lazy, Suspense } from 'react';
import { createSearchParams, Route } from 'react-router-dom';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { createRouteConfig } from '@ankr.com/utils';

import { TInceptionToken } from 'modules/api';
import { QueryLoading } from 'modules/common/components/QueryLoading';
import { ROOT_PATH } from 'modules/common/const';
import { useQueryParams } from 'modules/common/hooks/useQueryParams';
import { t } from 'modules/i18n';
import { DefaultLayout } from 'modules/layout';

interface IDeFiParams {
  token?: TInceptionToken;
  chainId?: EEthereumNetworkId;
}

const ROOT = `${ROOT_PATH}defi/`;

export const defiRouteConfig = createRouteConfig(
  {
    defi: {
      path: ROOT,
      generatePath: (params?: IDeFiParams) => {
        if (!params) {
          return ROOT;
        }

        const searchParams = createSearchParams();

        (['token', 'chainId'] as const).forEach(key => {
          const value = params[key];

          if (value) {
            searchParams.set(key, value.toString());
          }
        });

        return `${ROOT}?${searchParams.toString()}`;
      },
      useParams: () => {
        const queryParams = useQueryParams();

        const token = queryParams.get('token') ?? undefined;
        const chainId = queryParams.get('chainId') ?? undefined;

        return {
          token,
          chainId,
        };
      },
    },
  },
  ROOT,
);

const DeFi = lazy(() =>
  import('./screens/DeFi').then(({ DeFi }) => ({
    default: DeFi,
  })),
);

export function getDefiRoutes(): JSX.Element {
  return (
    <Route
      element={
        <DefaultLayout pageTitle={t('navigation.defi')}>
          <Suspense fallback={<QueryLoading />}>
            <DeFi />
          </Suspense>
        </DefaultLayout>
      }
      path={defiRouteConfig.defi.path}
    />
  );
}
