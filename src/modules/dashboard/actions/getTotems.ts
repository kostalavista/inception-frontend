import BigNumber from 'bignumber.js';

import { getProtocolTotems } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

export const { useGetTotemsQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getTotems: build.query<BigNumber, void>({
      queryFn: queryFnNotifyWrapper<void, never, BigNumber>(
        async () => {
          return {
            data: await getProtocolTotems(),
          };
        },
        error => getExtendedErrorText(error, t('request-error.get-totems')),
      ),
    }),
  }),
});
