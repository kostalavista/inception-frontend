import { EEthereumNetworkId } from '@ankr.com/provider';
import retry from 'async-retry';

import {
  getHistory,
  getWriteProvider,
  IHistoryEvent,
  TTokenToRestake,
} from 'modules/api';
import {
  PAST_EVENTS_DATA_POLL_INTERVAL,
  PAST_EVENTS_DATA_POLL_INTERVAL_MAX,
  PAST_EVENTS_DATA_RETRIES,
} from 'modules/common/const';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { DashboardCacheTags, WalletCacheTags, web3Api } from 'store/web3Api';

type THistory = IHistoryEvent[];
type TArgs = {
  token: TTokenToRestake;
  chainId: EEthereumNetworkId;
};

export const { useGetHistoryQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getHistory: build.query<THistory, TArgs>({
      queryFn: queryFnNotifyWrapper<TArgs, never, THistory>(
        async ({ token, chainId }) => {
          const provider = await getWriteProvider();
          return {
            data: await retry(() => getHistory(provider, token, chainId), {
              retries: PAST_EVENTS_DATA_RETRIES,
              factor: 1,
              minTimeout: PAST_EVENTS_DATA_POLL_INTERVAL,
              maxTimeout: PAST_EVENTS_DATA_POLL_INTERVAL_MAX,
            }),
          };
        },
        error => getExtendedErrorText(error, t('request-error.get-history')),
      ),
      providesTags: [WalletCacheTags.account, DashboardCacheTags.history],
    }),
  }),
});
