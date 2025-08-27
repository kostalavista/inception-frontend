import { EEthereumNetworkId } from '@ankr.com/provider';
import retry from 'async-retry';

import { getReadProvider, TInceptionToken } from 'modules/api';
import {
  getUnstakeTxData,
  IUnstakeTxData,
} from 'modules/api/sdk/getUnstakeTxData';
import {
  TX_DATA_POLL_INTERVAL,
  TX_DATA_POLL_INTERVAL_MAX,
  TX_DATA_RETRIES,
} from 'modules/common/const';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

type TArgs = {
  from: string;
  blockNumber: number;
  token: TInceptionToken;
  chainId: EEthereumNetworkId;
};

export const { useGetUnstakeTxDataQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getUnstakeTxData: build.query<IUnstakeTxData, TArgs>({
      queryFn: queryFnNotifyWrapper<TArgs, never, IUnstakeTxData>(
        async ({ chainId, ...props }) => {
          const provider = await getReadProvider(chainId);

          return {
            data: await retry(() => getUnstakeTxData({ provider, ...props }), {
              retries: TX_DATA_RETRIES,
              factor: 1,
              minTimeout: TX_DATA_POLL_INTERVAL,
              maxTimeout: TX_DATA_POLL_INTERVAL_MAX,
            }),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-unstake-data')),
      ),
    }),
  }),
});
