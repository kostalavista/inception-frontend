import { EEthereumNetworkId } from '@ankr.com/provider';

import { getErc20Symbol } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

interface IUseGetErc20SymbolQueryArgs {
  tokenAddress: string;
  chainId: EEthereumNetworkId;
}

export const { useGetErc20SymbolQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getErc20Symbol: build.query<string, IUseGetErc20SymbolQueryArgs>({
      queryFn: queryFnNotifyWrapper<IUseGetErc20SymbolQueryArgs, never, string>(
        async ({ tokenAddress, chainId }) => {
          return {
            data: await getErc20Symbol({
              chainId,
              tokenAddress,
            }),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-token-symbol')),
      ),
    }),
  }),
});
