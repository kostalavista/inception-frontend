import { getDefiPoolMultipliers, IDeFiPoolMultipler } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

export const { useGetDeFiPoolMultipliersQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getDeFiPoolMultipliers: build.query<IDeFiPoolMultipler[], unknown>({
      queryFn: queryFnNotifyWrapper<unknown, never, IDeFiPoolMultipler[]>(
        async () => {
          return {
            data: await getDefiPoolMultipliers(),
          };
        },
        error =>
          getExtendedErrorText(
            error,
            t('request-error.get-defi-pool-multipliers'),
          ),
      ),
    }),
  }),
});
