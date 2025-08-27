import { EEthereumNetworkId } from '@ankr.com/provider';
import retry from 'async-retry';

import {
  getWriteProvider,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api';
import { getLastUnstakeDate } from 'modules/api/sdk/getLastUnstakeDate';
import {
  PAST_EVENTS_DATA_POLL_INTERVAL,
  PAST_EVENTS_DATA_POLL_INTERVAL_MAX,
  PAST_EVENTS_DATA_RETRIES,
} from 'modules/common/const';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { DashboardCacheTags, WalletCacheTags, web3Api } from 'store/web3Api';

type TLastUnstakeDate = Date | null;
type TArgs = {
  token: TInceptionToken | TTokenToRestake;
  chainId: EEthereumNetworkId;
};

export const { useGetLastUnstakeDateQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getLastUnstakeDate: build.query<TLastUnstakeDate, TArgs>({
      queryFn: queryFnNotifyWrapper<TArgs, never, TLastUnstakeDate>(
        async ({ token, chainId }) => {
          const provider = await getWriteProvider();

          return {
            data: await retry(
              () => getLastUnstakeDate(provider, token, chainId),
              {
                retries: PAST_EVENTS_DATA_RETRIES,
                factor: 1,
                minTimeout: PAST_EVENTS_DATA_POLL_INTERVAL,
                maxTimeout: PAST_EVENTS_DATA_POLL_INTERVAL_MAX,
              },
            ),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-last-unstake')),
      ),
      providesTags: [
        WalletCacheTags.account,
        DashboardCacheTags.lastUnstakeDate,
      ],
    }),
  }),
});
