import { EEthereumNetworkId, IWeb3SendResult } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import {
  bridgeApprove,
  checkNetwork,
  getWriteProvider,
  TInceptionToken,
} from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { BridgeCacheTags, web3Api } from 'store/web3Api';

interface ApproveArgs {
  amount: BigNumber;
  token: TInceptionToken;
  fromChainId: EEthereumNetworkId;
}

export const { useBridgeApproveMutation } = web3Api.injectEndpoints({
  endpoints: build => ({
    bridgeApprove: build.mutation<IWeb3SendResult, ApproveArgs>({
      queryFn: queryFnNotifyWrapper<ApproveArgs, never, IWeb3SendResult>(
        async ({ amount, token, fromChainId }) => {
          const provider = await getWriteProvider();

          await checkNetwork(fromChainId);

          return {
            data: await bridgeApprove(provider, amount, token),
          };
        },
        error => getExtendedErrorText(error, t('request-error.approve')),
        { showConfirmNotification: true },
      ),
      invalidatesTags: [BridgeCacheTags.allowance],
    }),
  }),
});
