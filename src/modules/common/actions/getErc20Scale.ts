import { EEthereumNetworkId } from '@ankr.com/provider';

import { getErc20Scale } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

interface IUseGetErc20ScaleQueryArgs {
  tokenAddress: string;
  chainId: EEthereumNetworkId;
}

export const { useGetErc20ScaleQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getErc20Scale: build.query<number, IUseGetErc20ScaleQueryArgs>({
      queryFn: queryFnNotifyWrapper<IUseGetErc20ScaleQueryArgs, never, number>(
        async ({ tokenAddress, chainId }) => {
          return {
            data: await getErc20Scale({
              chainId,
              tokenAddress,
            }),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-token-scale')),
      ),
    }),
  }),
});
