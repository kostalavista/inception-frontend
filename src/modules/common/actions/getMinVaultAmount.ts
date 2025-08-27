import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import {
  getMinVaultAmount,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { CommonCacheTags, web3Api } from 'store/web3Api';

type TArgs = {
  token: TInceptionToken | TTokenToRestake;
  chainId: EEthereumNetworkId;
};

export const { useGetMinVaultAmountQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getMinVaultAmount: build.query<BigNumber, TArgs>({
      queryFn: queryFnNotifyWrapper<TArgs, never, BigNumber>(
        async ({ token, chainId }) => {
          return { data: await getMinVaultAmount(token, chainId) };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-min-vault-amount')),
      ),
      providesTags: [CommonCacheTags.minAmount],
    }),
  }),
});
