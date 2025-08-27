import retry from 'async-retry';

import { getReadProvider, TTokenToRestake } from 'modules/api';
import { getClaimTxData, IClaimTxData } from 'modules/api/sdk/getClaimTxData';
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
  blockNumber: number;
  from: string;
  token: TTokenToRestake;
};

export const { useGetClaimTxDataQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getClaimTxData: build.query<IClaimTxData, TArgs>({
      queryFn: queryFnNotifyWrapper<TArgs, never, IClaimTxData>(
        async args => {
          const provider = await getReadProvider();

          return {
            data: await retry(() => getClaimTxData({ provider, ...args }), {
              retries: TX_DATA_RETRIES,
              factor: 1,
              minTimeout: TX_DATA_POLL_INTERVAL,
              maxTimeout: TX_DATA_POLL_INTERVAL_MAX,
            }),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-claim-tx-data')),
      ),
    }),
  }),
});
