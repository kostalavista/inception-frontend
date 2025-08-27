import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import {
  getTokenBalance,
  getWriteProvider,
  getXERC20Balance,
  OInceptionToken,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { CommonCacheTags, WalletCacheTags, web3Api } from 'store/web3Api';

import { isTokenHomechain } from '../utils/isTokenHomechain';

interface IUseGetTokenBalanceQueryArgs {
  token: TTokenToRestake | TInceptionToken;
  chainId: EEthereumNetworkId;
  address?: string;
}

export const { useGetTokenBalanceQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getTokenBalance: build.query<BigNumber, IUseGetTokenBalanceQueryArgs>({
      queryFn: queryFnNotifyWrapper<
        IUseGetTokenBalanceQueryArgs,
        never,
        BigNumber
      >(
        async ({ token, chainId, address }) => {
          const provider = await getWriteProvider();

          const account = address ?? provider.currentAccount;

          if (isInceptionToken(token)) {
            const args = {
              account,
              chainId,
              token,
            };

            const method = isTokenHomechain(chainId, token)
              ? getTokenBalance(args)
              : getXERC20Balance(args);

            return {
              data: await method,
            };
          }

          return {
            data: await getTokenBalance({
              account,
              chainId,
              token,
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

function isInceptionToken(
  token: TTokenToRestake | TInceptionToken,
): token is TInceptionToken {
  return token in OInceptionToken;
}
