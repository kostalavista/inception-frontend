import { EEthereumNetworkId } from '@ankr.com/provider';

import {
  addTokenToWallet,
  getWriteProvider,
  TInceptionToken,
} from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

interface IUseAddTokenToWalletArgs {
  token: TInceptionToken;
  chainId: EEthereumNetworkId;
}

export const { useAddTokenToWalletMutation } = web3Api.injectEndpoints({
  endpoints: build => ({
    addTokenToWallet: build.mutation<boolean, IUseAddTokenToWalletArgs>({
      queryFn: queryFnNotifyWrapper<IUseAddTokenToWalletArgs, never, boolean>(
        async ({ token, chainId }) => {
          const provider = await getWriteProvider();
          // todo: show notification
          return {
            data: await addTokenToWallet(provider, token, chainId),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.add-in-to-wallet')),
      ),
    }),
  }),
});
