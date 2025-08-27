import { createSearchParams } from 'react-router-dom';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { createRouteConfig } from '@ankr.com/utils';

import { TInceptionToken, TTokenToRestake } from 'modules/api';
import { ROOT_PATH } from 'modules/common/const';
import { useQueryParams } from 'modules/common/hooks/useQueryParams';

const ROOT = `${ROOT_PATH}restaking/`;
const RESTAKE_STATUS = `${ROOT}restake-status/`;
const RESTAKE = `${ROOT}restake/`;

interface IRestakingParams {
  token?: TTokenToRestake;
  chainId?: EEthereumNetworkId;
  inceptionToken?: TInceptionToken;
}

export const restakingRouteConfig = createRouteConfig(
  {
    restaking: {
      path: ROOT,
      generatePath: () => ROOT,
    },

    restakeStatus: {
      path: RESTAKE_STATUS,
      generatePath: () => RESTAKE_STATUS,
    },
    restake: {
      path: RESTAKE,
      generatePath: (params: IRestakingParams | void) => {
        if (!params) {
          return RESTAKE;
        }

        const { token, chainId, inceptionToken } = params || {};
        const searchParams = createSearchParams();

        if (token) {
          searchParams.set('token', token);
        }

        if (chainId) {
          searchParams.set('chainId', chainId.toString());
        }

        if (inceptionToken) {
          searchParams.set('inceptionToken', inceptionToken);
        }

        return `${RESTAKE}?${searchParams.toString()}`;
      },
      useParams: () => {
        const queryParams = useQueryParams();

        return {
          token: queryParams.get('token') ?? undefined,
          chainId: queryParams.get('chainId') ?? undefined,
          inceptionToken: queryParams.get('inceptionToken') ?? undefined,
        };
      },
    },
  },
  ROOT,
);
