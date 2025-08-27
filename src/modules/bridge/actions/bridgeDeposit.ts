import { EEthereumNetworkId, IWeb3SendResult } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import {
  bridgeDeposit,
  checkNetwork,
  getWriteProvider,
  TInceptionToken,
} from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { BridgeCacheTags, web3Api } from 'store/web3Api';

interface DepositArgs {
  amount: BigNumber;
  token: TInceptionToken;
  fromChainId: EEthereumNetworkId;
  toChainId: EEthereumNetworkId;
  receiver: string;
  isXERC20: boolean;
}

export const { useBridgeDepositMutation } = web3Api.injectEndpoints({
  endpoints: build => ({
    bridgeDeposit: build.mutation<IWeb3SendResult, DepositArgs>({
      queryFn: queryFnNotifyWrapper<DepositArgs, never, IWeb3SendResult>(
        async ({
          amount,
          token,
          fromChainId,
          toChainId,
          receiver,
          isXERC20,
        }) => {
          const provider = await getWriteProvider();

          await checkNetwork(fromChainId);

          return {
            data: await bridgeDeposit({
              provider,
              amount,
              token,
              receiver,
              destinationChain: toChainId,
              isXERC20,
            }),
          };
        },
        error => getExtendedErrorText(error, t('request-error.bridge-deposit')),
        { showConfirmNotification: true },
      ),
      invalidatesTags: [BridgeCacheTags.allowance],
    }),
  }),
});
