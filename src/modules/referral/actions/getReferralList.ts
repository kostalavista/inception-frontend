import { getReferralList, IReferralData } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

export const { useGetReferralListQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getReferralList: build.query<IReferralData[], { code: string }>({
      queryFn: queryFnNotifyWrapper<{ code: string }, never, IReferralData[]>(
        async ({ code }) => {
          return {
            data: await getReferralList(code),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-referral-list')),
      ),
    }),
  }),
});
