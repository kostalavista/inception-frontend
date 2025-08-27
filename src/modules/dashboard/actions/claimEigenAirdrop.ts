import { checkNetwork, claimEigenAirdrop, getWriteProvider } from 'modules/api';
import { ETH_NETWORK_BY_ENV } from 'modules/common/const';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { CommonCacheTags, web3Api } from 'store/web3Api';

export const { useClaimEigenAirdropMutation } = web3Api.injectEndpoints({
  endpoints: build => ({
    claimEigenAirdrop: build.mutation<string, void>({
      queryFn: queryFnNotifyWrapper<void, never, string>(
        async () => {
          const provider = await getWriteProvider();
          await checkNetwork(ETH_NETWORK_BY_ENV);
          const { transactionHash, receiptPromise } = await claimEigenAirdrop(
            provider,
          );

          await receiptPromise;

          return {
            data: transactionHash,
          };
        },
        error => getExtendedErrorText(error, t('request-error.claim')),
        { showConfirmNotification: true },
      ),
      invalidatesTags: [
        CommonCacheTags.eigenBalance,
        CommonCacheTags.tokenBalance,
      ],
    }),
  }),
});
