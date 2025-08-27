import { getFeaturedDeFiPools, TFeaturedDeFiPoolData } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

export const { useGetFeaturedDeFiPoolsQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getFeaturedDeFiPools: build.query<TFeaturedDeFiPoolData[], unknown>({
      queryFn: queryFnNotifyWrapper<unknown, never, TFeaturedDeFiPoolData[]>(
        async () => {
          return {
            data: await getFeaturedDeFiPools(),
          };
        },
        error => getExtendedErrorText(error, t('request-error.get-defi-pools')),
      ),
    }),
  }),
});
