import BigNumber from 'bignumber.js';

import { getUserPearls, getWriteProvider } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { WalletCacheTags, web3Api } from 'store/web3Api';

export const { useGetUserPearlsQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getUserPearls: build.query<BigNumber, void>({
      queryFn: queryFnNotifyWrapper<void, never, BigNumber>(
        async () => {
          const provider = await getWriteProvider();

          return {
            data: await getUserPearls(provider.currentAccount),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-user-pearls')),
      ),
      providesTags: [WalletCacheTags.account],
    }),
  }),
});
