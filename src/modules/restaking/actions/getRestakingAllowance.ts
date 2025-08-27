import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getAllowance, getWriteProvider } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { RestakingCacheTags, WalletCacheTags, web3Api } from 'store/web3Api';

interface IGetRestakingAllowanceArgs {
  tokenAddress: string;
  spender: string;
  chainId: EEthereumNetworkId;
}

export const { useGetRestakingAllowanceQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getRestakingAllowance: build.query<BigNumber, IGetRestakingAllowanceArgs>({
      queryFn: queryFnNotifyWrapper<
        IGetRestakingAllowanceArgs,
        never,
        BigNumber
      >(
        async args => {
          const { currentAccount } = await getWriteProvider();

          return {
            data: await getAllowance({ account: currentAccount, ...args }),
          };
        },
        error =>
          getExtendedErrorText(
            error,
            t('request-error.get-restaking-allowance'),
          ),
      ),
      providesTags: [WalletCacheTags.account, RestakingCacheTags.allowance],
    }),
  }),
});
