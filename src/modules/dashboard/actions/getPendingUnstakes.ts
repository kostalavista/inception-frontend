import BigNumber from 'bignumber.js';

import {
  getPendingWithdrawal,
  getWriteProvider,
  OTokenToRestake,
  TTokenToRestake,
} from 'modules/api';
import { ETH_NETWORK_BY_ENV, ZERO } from 'modules/common/const';
import { availableTokens } from 'modules/common/featureConfig';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { DashboardCacheTags, WalletCacheTags, web3Api } from 'store/web3Api';

const tokens = Object.values<TTokenToRestake>(OTokenToRestake);

export type IPendingWithdrawal = Record<TTokenToRestake, BigNumber>;

export const defaultPendingUnstakes = tokens.reduce((result, token) => {
  // eslint-disable-next-line no-param-reassign
  result[token] = ZERO;
  return result;
}, {} as IPendingWithdrawal);

export const { useGetPendingUnstakesQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getPendingUnstakes: build.query<IPendingWithdrawal, void>({
      queryFn: queryFnNotifyWrapper<void, never, IPendingWithdrawal>(
        async () => {
          const provider = await getWriteProvider();

          const promises = tokens.map(token => {
            if (!availableTokens[token]) {
              return ZERO;
            }

            return getPendingWithdrawal(
              provider.currentAccount,
              token,
              ETH_NETWORK_BY_ENV,
            );
          });

          const pendingWithdrawals = await Promise.all(promises);

          const data = tokens.reduce((acc, token, index) => {
            acc[token] = pendingWithdrawals[index];
            return acc;
          }, {} as IPendingWithdrawal);

          return { data };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-pending-unstake')),
      ),
      providesTags: [
        WalletCacheTags.account,
        DashboardCacheTags.pendingUstakes,
      ],
    }),
  }),
});
