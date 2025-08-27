import BigNumber from 'bignumber.js';

import { getEthPrice } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

export const { useGetEthPriceInUsdQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getEthPriceInUsd: build.query<BigNumber, void>({
      queryFn: queryFnNotifyWrapper<void, never, BigNumber>(
        async () => {
          return { data: await getEthPrice() };
        },
        error => getExtendedErrorText(error, t('request-error.get-eth-price')),
      ),
    }),
  }),
});
