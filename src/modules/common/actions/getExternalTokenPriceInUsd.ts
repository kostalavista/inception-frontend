import BigNumber from 'bignumber.js';

import { getExternalTokenPrice, TExtraTokenToRestake } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

export const { useGetExternalTokenPriceInUsdQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getExternalTokenPriceInUsd: build.query<BigNumber, TExtraTokenToRestake>({
      queryFn: queryFnNotifyWrapper<TExtraTokenToRestake, never, BigNumber>(
        async (token: TExtraTokenToRestake) => {
          return { data: await getExternalTokenPrice(token) };
        },
        error =>
          getExtendedErrorText(
            error,
            t('request-error.get-external-token-price'),
          ),
      ),
    }),
  }),
});
