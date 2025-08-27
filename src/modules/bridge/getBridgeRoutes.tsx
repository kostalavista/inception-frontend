import { lazy, Suspense } from 'react';
import { createSearchParams, Route } from 'react-router-dom';
import { createRouteConfig } from '@ankr.com/utils';

import { ReactComponent as BridgeIcon } from 'assets/icons/bridging.svg';
import { TInceptionToken } from 'modules/api';
import { QueryLoading } from 'modules/common/components/QueryLoading';
import { ROOT_PATH } from 'modules/common/const';
import { useQueryParams } from 'modules/common/hooks/useQueryParams';
import { t } from 'modules/i18n';
import { AppModeLayout, DefaultLayout } from 'modules/layout';

const ROOT = `${ROOT_PATH}bridge/`;

interface IBridgeParams {
  fromChainId?: string;
  inceptionToken?: TInceptionToken;
}

interface IBridgingParams {
  fromChainId?: string;
  toChainId?: string;
  tx?: string;
  inceptionToken?: TInceptionToken;
  sender?: string;
  receiver?: string;
  amount: string;
}

export const bridgeRouteConfig = createRouteConfig(
  {
    bridge: {
      path: ROOT,
      generatePath: (params?: IBridgeParams) => {
        if (!params) {
          return ROOT;
        }

        const searchParams = createSearchParams();

        (['fromChainId', 'inceptionToken'] as const).forEach(key => {
          const value = params[key];

          if (value) {
            searchParams.set(key, value);
          }
        });

        return `${ROOT}?${searchParams.toString()}`;
      },
      useParams: () => {
        const queryParams = useQueryParams();

        const fromChainId = queryParams.get('fromChainId') ?? undefined;
        const inceptionToken = queryParams.get('inceptionToken') ?? undefined;

        return {
          fromChainId,
          inceptionToken,
        };
      },
    },
    bridging: {
      path: `${ROOT}bridging`,
      generatePath: (params?: IBridgingParams) => {
        if (!params) {
          return `${ROOT}bridging`;
        }

        const searchParams = createSearchParams();

        (
          [
            'fromChainId',
            'toChainId',
            'tx',
            'inceptionToken',
            'amount',
            'sender',
            'receiver',
          ] as const
        ).forEach(key => {
          const value = params[key];

          if (value) {
            searchParams.set(key, value);
          }
        });

        return `${ROOT}bridging?${searchParams.toString()}`;
      },
      useParams: () => {
        const queryParams = useQueryParams();

        const fromChainId = queryParams.get('fromChainId') ?? undefined;
        const toChainId = queryParams.get('toChainId') ?? undefined;
        const inceptionToken = queryParams.get('inceptionToken') ?? undefined;
        const tx = queryParams.get('tx') ?? undefined;
        const amount = queryParams.get('amount') ?? undefined;
        const sender = queryParams.get('sender') ?? undefined;
        const receiver = queryParams.get('receiver') ?? undefined;

        return {
          fromChainId,
          toChainId,
          inceptionToken,
          tx,
          amount,
          sender,
          receiver,
        };
      },
    },
  },
  ROOT,
);

const Bridge = lazy(() =>
  import('./screens/Bridge').then(({ Bridge }) => ({
    default: Bridge,
  })),
);

const Bridging = lazy(() =>
  import('./screens/Bridging').then(({ Bridging }) => ({
    default: Bridging,
  })),
);

export function getBridgeRoutes(): JSX.Element {
  return (
    <>
      <Route
        element={
          <DefaultLayout pageTitle={t('navigation.bridge')}>
            <Suspense fallback={<QueryLoading />}>
              <AppModeLayout icon={BridgeIcon} title={t('navigation.bridge')}>
                <Bridge />
              </AppModeLayout>
            </Suspense>
          </DefaultLayout>
        }
        path={bridgeRouteConfig.bridge.path}
      />

      <Route
        element={
          <DefaultLayout pageTitle={t('navigation.bridge')}>
            <Suspense fallback={<QueryLoading />}>
              <Bridging />
            </Suspense>
          </DefaultLayout>
        }
        path={bridgeRouteConfig.bridging.path}
      />
    </>
  );
}
