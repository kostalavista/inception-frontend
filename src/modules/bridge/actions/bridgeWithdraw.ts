import { EEthereumNetworkId, IWeb3SendResult } from '@ankr.com/provider';

import { getWriteProvider } from 'modules/api';
import { bridgeWithdraw } from 'modules/api/sdk/bridgeWithdraw';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

interface DepositArgs {
  fromChainId: EEthereumNetworkId;
  txHash: string;
  rawPayload: string;
  newSignature: string;
}

export const { useBridgeWithdrawMutation } = web3Api.injectEndpoints({
  endpoints: build => ({
    bridgeWithdraw: build.mutation<IWeb3SendResult, DepositArgs>({
      queryFn: queryFnNotifyWrapper<DepositArgs, never, IWeb3SendResult>(
        async ({ fromChainId, txHash, rawPayload, newSignature }) => {
          const provider = await getWriteProvider();

          return {
            data: await bridgeWithdraw({
              provider,
              fromChainId,
              txHash,
              rawPayload,
              newSignature,
            }),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.bridge-withdraw')),
        { showConfirmNotification: true },
      ),
    }),
  }),
});
