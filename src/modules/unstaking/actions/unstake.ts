import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import {
  checkNetwork,
  getWriteProvider,
  TInceptionToken,
  TWithdrawMethod,
  withdraw,
} from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { CommonCacheTags, DashboardCacheTags, web3Api } from 'store/web3Api';

type TTxHash = string;

export interface IUnstakeArgs {
  amount: BigNumber;
  token: TInceptionToken;
  method: TWithdrawMethod;
  chainId: EEthereumNetworkId;
}

export const { useUnstakeMutation } = web3Api.injectEndpoints({
  endpoints: build => ({
    unstake: build.mutation<TTxHash, IUnstakeArgs>({
      queryFn: queryFnNotifyWrapper<IUnstakeArgs, never, TTxHash>(
        async ({ amount, token, method, chainId }) => {
          const provider = await getWriteProvider();

          await checkNetwork(chainId);

          const { transactionHash } = await withdraw({
            provider,
            amount,
            token,
            method,
            chainId,
          });

          return {
            data: transactionHash,
          };
        },
        error => getExtendedErrorText(error, t('request-error.unstake')),
        { showConfirmNotification: true },
      ),
      invalidatesTags: [
        CommonCacheTags.tokenBalance,
        DashboardCacheTags.pendingUstakes,
        DashboardCacheTags.isAbleToClaim,
        DashboardCacheTags.lastUnstakeDate,
        DashboardCacheTags.history,
      ],
    }),
  }),
});
