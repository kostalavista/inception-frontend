import {
  getIsAbleToClaim,
  getWriteProvider,
  IGetIsAbleToClaimData,
  TTokenToRestake,
} from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { DashboardCacheTags, WalletCacheTags, web3Api } from 'store/web3Api';

export const { useGetIsAbleToClaimQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getIsAbleToClaim: build.query<IGetIsAbleToClaimData, TTokenToRestake>({
      queryFn: queryFnNotifyWrapper<
        TTokenToRestake,
        never,
        IGetIsAbleToClaimData
      >(
        async token => {
          const provider = await getWriteProvider();

          return {
            data: await getIsAbleToClaim(provider, token),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-is-able-to-claim')),
      ),
      providesTags: [WalletCacheTags.account, DashboardCacheTags.isAbleToClaim],
    }),
  }),
});
