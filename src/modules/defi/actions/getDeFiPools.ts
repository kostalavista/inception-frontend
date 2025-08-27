import { getDeFiPools, TDeFiPoolData } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

export const { useGetDeFiPoolsQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getDeFiPools: build.query<TDeFiPoolData[], unknown>({
      queryFn: queryFnNotifyWrapper<unknown, never, TDeFiPoolData[]>(
        async () => {
          return {
            data: await getDeFiPools(),
          };
        },
        error => getExtendedErrorText(error, t('request-error.get-defi-pools')),
      ),
    }),
  }),
});
