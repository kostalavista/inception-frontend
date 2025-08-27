import { EEthereumNetworkId, IWeb3SendResult } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import {
  checkNetwork,
  deposit,
  depositWithReferral,
  getWriteProvider,
  TTokenToRestake,
} from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import {
  CommonCacheTags,
  DashboardCacheTags,
  RestakingCacheTags,
  web3Api,
} from 'store/web3Api';

export interface IDepositArgs {
  amount: BigNumber;
  token: TTokenToRestake;
  chainId: EEthereumNetworkId;
  referralCode?: string;
}

export const { useDepositMutation } = web3Api.injectEndpoints({
  endpoints: build => ({
    deposit: build.mutation<IWeb3SendResult, IDepositArgs>({
      queryFn: queryFnNotifyWrapper<IDepositArgs, never, IWeb3SendResult>(
        async ({ amount, token, chainId, referralCode }) => {
          const provider = await getWriteProvider();

          await checkNetwork(chainId);

          if (referralCode) {
            return {
              data: await depositWithReferral({
                provider,
                amount,
                token,
                code: referralCode,
              }),
            };
          }

          return {
            data: await deposit({
              provider,
              amount,
              token,
            }),
          };
        },
        error => getExtendedErrorText(error, t('request-error.restake')),
        { showConfirmNotification: true },
      ),
      invalidatesTags: [
        CommonCacheTags.tokenBalance,
        DashboardCacheTags.history,
        RestakingCacheTags.allowance,
      ],
    }),
  }),
});
