import { EEthereumNetworkId, IWeb3SendResult } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { approve, checkNetwork, getWriteProvider } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

interface ApproveArgs {
  amount: BigNumber;
  tokenAddress: string;
  spender: string;
  chainId: EEthereumNetworkId;
}

export const { useApproveMutation } = web3Api.injectEndpoints({
  endpoints: build => ({
    approve: build.mutation<IWeb3SendResult, ApproveArgs>({
      queryFn: queryFnNotifyWrapper<ApproveArgs, never, IWeb3SendResult>(
        async args => {
          const provider = await getWriteProvider();

          await checkNetwork(args.chainId);

          return {
            data: await approve({ provider, ...args }),
          };
        },
        error => getExtendedErrorText(error, t('request-error.approve')),
        { showConfirmNotification: true },
      ),
    }),
  }),
});
