import BigNumber from 'bignumber.js';

import {
  getInceptionToken,
  getTVL,
  OTokenToRestake,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api';
import { ZERO } from 'modules/common/const';
import { availableTokens } from 'modules/common/featureConfig';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

type TvlResponse = Record<TInceptionToken, BigNumber>;

const tokens = Object.values<TTokenToRestake>(OTokenToRestake);

export const { useGetTVLQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getTVL: build.query<TvlResponse, void>({
      queryFn: queryFnNotifyWrapper<void, never, TvlResponse>(
        async () => {
          const requests = tokens.map(token => {
            if (!availableTokens[token]) {
              return Promise.resolve(ZERO);
            }

            const inceptionToken = getInceptionToken(token);
            return getTVL(inceptionToken);
          });

          const results = await Promise.all(requests);

          const data = tokens.reduce((acc, token, index) => {
            const inceptionToken = getInceptionToken(token);
            acc[inceptionToken] = results[index];
            return acc;
          }, {} as TvlResponse);

          return { data };
        },
        error => getExtendedErrorText(error, t('request-error.get-tvl')),
      ),
    }),
  }),
});
