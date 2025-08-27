import BigNumber from 'bignumber.js';

import {
  getBnbPrice,
  getBtcPrice,
  getEigenPrice,
  getEthPrice,
  getFraxPrice,
  TBaseToken,
} from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

import { ZERO } from '../const';

type TResult = Record<TBaseToken, BigNumber>;

export const BASE_TOKENS_PRICE_EMPTY_RESULT: TResult = {
  ETH: ZERO,
  BNB: ZERO,
  FRAX: ZERO,
  BTC: ZERO,
  EIGEN: ZERO,
};

export const { useGetBaseTokensPriceQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getBaseTokensPrice: build.query<TResult, void>({
      queryFn: queryFnNotifyWrapper<void, never, TResult>(
        async () => {
          const [ETH, BNB, FRAX, BTC, EIGEN] = await Promise.all([
            getEthPrice(),
            getBnbPrice(),
            getFraxPrice(),
            getBtcPrice(),
            getEigenPrice(),
          ]);

          const data: TResult = {
            ETH,
            BNB,
            FRAX,
            BTC,
            EIGEN,
          };
          return { data };
        },
        error => getExtendedErrorText(error, t('request-error.get-eth-price')),
      ),
    }),
  }),
});
