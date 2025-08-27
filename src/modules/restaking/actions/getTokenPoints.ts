import { getTokenPoints, TTokenPoints } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

export const { useGetTokenPointsQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getTokenPoints: build.query<TTokenPoints[], unknown>({
      queryFn: queryFnNotifyWrapper<unknown, never, TTokenPoints[]>(
        async () => {
          return {
            data: await getTokenPoints(),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-token-points')),
      ),
    }),
  }),
});
