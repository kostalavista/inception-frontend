import BigNumber from 'bignumber.js';

import {
  getBridgeAllowance,
  getWriteProvider,
  TInceptionToken,
} from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { BridgeCacheTags, WalletCacheTags, web3Api } from 'store/web3Api';

export const { useGetBridgeAllowanceQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getBridgeAllowance: build.query<BigNumber, TInceptionToken>({
      queryFn: queryFnNotifyWrapper<TInceptionToken, never, BigNumber>(
        async token => {
          const { currentAccount } = await getWriteProvider();

          return { data: await getBridgeAllowance(token, currentAccount) };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-bridge-allowance')),
      ),
      providesTags: [WalletCacheTags.account, BridgeCacheTags.allowance],
    }),
  }),
});
