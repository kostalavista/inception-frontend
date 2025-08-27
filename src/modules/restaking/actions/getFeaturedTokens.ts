import { getFeaturedTokens, TTokenToRestake } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

export const { useGetFeaturedTokensQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getFeaturedTokens: build.query<TTokenToRestake[], void>({
      queryFn: queryFnNotifyWrapper<void, never, TTokenToRestake[]>(
        async () => {
          return {
            data: await getFeaturedTokens(),
          };
        },
        error => getExtendedErrorText(error, t('request-error.get-defi-pools')),
      ),
    }),
  }),
});
