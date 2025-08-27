import BigNumber from 'bignumber.js';

import { getEigenLayerPoints } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

type Result = BigNumber;
type Args = void;

export const { useGetEigenLayerPointsQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getEigenLayerPoints: build.query<Result, Args>({
      queryFn: queryFnNotifyWrapper<Args, never, Result>(
        async () => {
          return { data: await getEigenLayerPoints() };
        },
        error => getExtendedErrorText(error, t('request-error.get-points')),
      ),
    }),
  }),
});
