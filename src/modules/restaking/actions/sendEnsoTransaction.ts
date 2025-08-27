import { IWeb3SendResult } from '@ankr.com/provider';

import {
  checkNetwork,
  getWriteProvider,
  IEnsoTransactionRequest,
  sendEnsoTransaction,
} from 'modules/api';
import { ETH_NETWORK_BY_ENV } from 'modules/common/const';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { CommonCacheTags, DashboardCacheTags, web3Api } from 'store/web3Api';

export const { useSendEnsoTransactionMutation } = web3Api.injectEndpoints({
  endpoints: build => ({
    sendEnsoTransaction: build.mutation<
      IWeb3SendResult,
      IEnsoTransactionRequest
    >({
      queryFn: queryFnNotifyWrapper<
        IEnsoTransactionRequest,
        never,
        IWeb3SendResult
      >(
        async txRequest => {
          const provider = await getWriteProvider();

          await checkNetwork(ETH_NETWORK_BY_ENV);

          return {
            data: await sendEnsoTransaction(provider, txRequest),
          };
        },
        error => getExtendedErrorText(error, t('request-error.restake')),
        { showConfirmNotification: true },
      ),
      invalidatesTags: [
        CommonCacheTags.tokenBalance,
        DashboardCacheTags.history,
      ],
    }),
  }),
});
