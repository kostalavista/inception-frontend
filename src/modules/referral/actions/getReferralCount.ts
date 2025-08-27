import BigNumber from 'bignumber.js';

import { getReferralCount } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

export const { useGetReferralCountQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getReferralCount: build.query<BigNumber, { code: string }>({
      queryFn: queryFnNotifyWrapper<{ code: string }, never, BigNumber>(
        async ({ code }) => {
          return {
            data: await getReferralCount(code),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-referral-count')),
      ),
    }),
  }),
});
