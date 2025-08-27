import BigNumber from 'bignumber.js';

import { getWriteProvider } from 'modules/api';
import { getUserEigenLayerPoints } from 'modules/api/sdk/getUserEigenLayerPoints';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { WalletCacheTags, web3Api } from 'store/web3Api';

export const { useGetUserEigenLayerPointsQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getUserEigenLayerPoints: build.query<BigNumber, void>({
      queryFn: queryFnNotifyWrapper<void, never, BigNumber>(
        async () => {
          const provider = await getWriteProvider();

          return {
            data: await getUserEigenLayerPoints(provider.currentAccount),
          };
        },
        error =>
          getExtendedErrorText(
            error,
            t('request-error.get-user-eigen-layer-points'),
          ),
      ),
      providesTags: [WalletCacheTags.account],
    }),
  }),
});
