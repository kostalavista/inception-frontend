import { getDeFiPoolsStat, IGetDefiPoolsStatData } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

export const { useGetDeFiPoolStatQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getDeFiPoolStat: build.query<IGetDefiPoolsStatData, string[]>({
      queryFn: queryFnNotifyWrapper<string[], never, IGetDefiPoolsStatData>(
        async poolIds => {
          return {
            data: await getDeFiPoolsStat(poolIds),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-defi-pools-stat')),
      ),
    }),
  }),
});
