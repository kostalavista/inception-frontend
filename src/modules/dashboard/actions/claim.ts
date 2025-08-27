import {
  checkNetwork,
  claim,
  getWriteProvider,
  TTokenToRestake,
} from 'modules/api';
import { ETH_NETWORK_BY_ENV } from 'modules/common/const';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { CommonCacheTags, DashboardCacheTags, web3Api } from 'store/web3Api';

export const { useClaimMutation } = web3Api.injectEndpoints({
  endpoints: build => ({
    claim: build.mutation<string, TTokenToRestake>({
      queryFn: queryFnNotifyWrapper<TTokenToRestake, never, string>(
        async token => {
          const provider = await getWriteProvider();
          await checkNetwork(ETH_NETWORK_BY_ENV);
          const { transactionHash } = await claim(provider, token);
          return {
            data: transactionHash,
          };
        },
        error => getExtendedErrorText(error, t('request-error.claim')),
        { showConfirmNotification: true },
      ),
      invalidatesTags: [
        DashboardCacheTags.isAbleToClaim,
        DashboardCacheTags.pendingUstakes,
        DashboardCacheTags.history,
        CommonCacheTags.tokenBalance,
      ],
    }),
  }),
});
