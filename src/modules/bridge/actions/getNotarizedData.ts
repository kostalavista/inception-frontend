import { EEthereumNetworkId } from '@ankr.com/provider';
import retry from 'async-retry';

import { getNotarizedData, INotarizedTransaction } from 'modules/api';
import {
  TX_DATA_POLL_INTERVAL_MAX,
  TX_DATA_RETRIES,
} from 'modules/common/const';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

interface IUseGetNotarizedDataArgs {
  chainId: EEthereumNetworkId;
  txHash: string;
}

export const { useGetNotarizedDataQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getNotarizedData: build.query<
      INotarizedTransaction,
      IUseGetNotarizedDataArgs
    >({
      queryFn: queryFnNotifyWrapper<
        IUseGetNotarizedDataArgs,
        never,
        INotarizedTransaction
      >(
        async ({ chainId, txHash }) => {
          return {
            data: await retry(() => getNotarizedData({ chainId, txHash }), {
              retries: TX_DATA_RETRIES,
              factor: 1,
              minTimeout: TX_DATA_POLL_INTERVAL_MAX,
              maxTimeout: TX_DATA_POLL_INTERVAL_MAX,
            }),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-notarized-data')),
      ),
    }),
  }),
});
