import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getErc20Balance, getWriteProvider } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { CommonCacheTags, WalletCacheTags, web3Api } from 'store/web3Api';

interface IUseGetErc20BalanceQueryArgs {
  tokenAddress: string;
  chainId: EEthereumNetworkId;
}

export const { useGetErc20BalanceQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getErc20Balance: build.query<BigNumber, IUseGetErc20BalanceQueryArgs>({
      queryFn: queryFnNotifyWrapper<
        IUseGetErc20BalanceQueryArgs,
        never,
        BigNumber
      >(
        async ({ tokenAddress, chainId }) => {
          const provider = await getWriteProvider();

          return {
            data: await getErc20Balance({
              account: provider.currentAccount,
              chainId,
              tokenAddress,
            }),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-token-balance')),
      ),
      providesTags: [WalletCacheTags.account, CommonCacheTags.tokenBalance],
    }),
  }),
});
