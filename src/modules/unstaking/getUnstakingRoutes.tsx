import { JSX, lazy, Suspense } from 'react';
import { createSearchParams, Route } from 'react-router-dom';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { createRouteConfig } from '@ankr.com/utils';

import { ReactComponent as UnstakingIcon } from 'assets/icons/unstaking.svg';
import { TInceptionToken } from 'modules/api';
import { QueryLoading } from 'modules/common/components/QueryLoading';
import { ROOT_PATH } from 'modules/common/const';
import { useQueryParams } from 'modules/common/hooks/useQueryParams';
import { t } from 'modules/i18n';
import { AppModeLayout, DefaultLayout } from 'modules/layout';

const ROOT = `${ROOT_PATH}unstaking/`;
const UNSTAKING_STATUS_PATH = `${ROOT}status/`;

interface IUnstakingStatusParams {
  txHash: string;
  inceptionToken: TInceptionToken;
  chainId: string;
}

interface IUnstakingParams {
  inceptionToken?: TInceptionToken;
  chainId?: EEthereumNetworkId;
}

export const unstakingRouteConfig = createRouteConfig(
  {
    unstaking: {
      path: ROOT,
      generatePath: (params?: IUnstakingParams) => {
        if (!params) {
          return ROOT;
        }

        const { inceptionToken, chainId } = params || {};

        const searchParams = createSearchParams();

        if (inceptionToken) {
          searchParams.set('inceptionToken', inceptionToken);
        }

        if (chainId) {
          searchParams.set('chainId', chainId.toString());
        }

        return `${ROOT}?${searchParams.toString()}`;
      },
      useParams: () => {
        const queryParams = useQueryParams();

        return {
          inceptionToken: queryParams.get('inceptionToken') ?? undefined,
          chainId: queryParams.get('chainId') ?? undefined,
        };
      },
    },

    unstakingStatus: {
      path: UNSTAKING_STATUS_PATH,
      generatePath: ({
        txHash,
        inceptionToken,
        chainId,
      }: IUnstakingStatusParams) => {
        const searchParams = createSearchParams({
          txHash,
          inceptionToken,
          chainId,
        });
        return `${UNSTAKING_STATUS_PATH}?${searchParams.toString()}`;
      },

      useParams: () => {
        const queryParams = useQueryParams();

        return {
          txHash: queryParams.get('txHash') ?? undefined,
          inceptionToken: queryParams.get('inceptionToken') ?? undefined,
          chainId: queryParams.get('chainId') ?? undefined,
        };
      },
    },
  },
  ROOT,
);

const Unstaking = lazy(() =>
  import('./screens/Unstaking').then(({ Unstaking }) => ({
    default: Unstaking,
  })),
);

const UnstakeStatus = lazy(() =>
  import('./screens/UnstakeStatus').then(({ UnstakeStatus }) => ({
    default: UnstakeStatus,
  })),
);

export function getUnstakingRoutes(): JSX.Element {
  return (
    <>
      <Route
        element={
          <DefaultLayout pageTitle={t('navigation.unstaking')}>
            <Suspense fallback={<QueryLoading />}>
              <AppModeLayout
                icon={UnstakingIcon}
                title={t('navigation.unstaking')}
              >
                <Unstaking />
              </AppModeLayout>
            </Suspense>
          </DefaultLayout>
        }
        path={unstakingRouteConfig.root}
      />

      <Route
        element={
          <DefaultLayout pageTitle={t('navigation.unstaking')}>
            <Suspense fallback={<QueryLoading />}>
              <UnstakeStatus />
            </Suspense>
          </DefaultLayout>
        }
        path={unstakingRouteConfig.unstakingStatus.path}
      />
    </>
  );
}
