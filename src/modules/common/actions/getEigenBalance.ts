import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getEigenBalance, getWriteProvider } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { CommonCacheTags, WalletCacheTags, web3Api } from 'store/web3Api';

export const { useGetEigenBalanceQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getEigenBalance: build.query<BigNumber, EEthereumNetworkId>({
      queryFn: queryFnNotifyWrapper<EEthereumNetworkId, never, BigNumber>(
        async chainId => {
          const provider = await getWriteProvider();

          return {
            data: await getEigenBalance({
              account: provider.currentAccount,
              chainId,
            }),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-token-balance')),
      ),
      providesTags: [WalletCacheTags.account, CommonCacheTags.eigenBalance],
    }),
  }),
});
