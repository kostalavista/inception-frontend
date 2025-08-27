import { getInvestorInviteStatus, getWriteProvider } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { InvestorCacheTags, WalletCacheTags, web3Api } from 'store/web3Api';

export const { useGetInvestorInviteStatusQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getInvestorInviteStatus: build.query<boolean, void>({
      queryFn: queryFnNotifyWrapper<void, never, boolean>(
        async () => {
          const provider = await getWriteProvider();

          return {
            data: await getInvestorInviteStatus(provider.currentAccount),
          };
        },
        error =>
          getExtendedErrorText(
            error,
            t('request-error.get-investor-invite-status'),
          ),
      ),
      providesTags: [WalletCacheTags.account, InvestorCacheTags.inviteStatus],
    }),
  }),
});
