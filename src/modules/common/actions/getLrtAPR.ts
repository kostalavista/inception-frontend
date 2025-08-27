import BigNumber from 'bignumber.js';

import { getAllLrtAPRs, OInceptionToken, TInceptionToken } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

type LrtAPRs = Record<TInceptionToken, BigNumber>;

const DEFAULT_APR = new BigNumber(4);

export const defaultLrtAPRs = Object.values<TInceptionToken>(
  OInceptionToken,
).reduce((acc, token) => {
  acc[token] = DEFAULT_APR;
  return acc;
}, {} as LrtAPRs);

export const { useGetLrtAPRQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getLrtAPR: build.query<LrtAPRs, void>({
      queryFn: queryFnNotifyWrapper<void, never, LrtAPRs>(
        async () => {
          return {
            data: await getAllLrtAPRs(),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-restaking-apr')),
      ),
    }),
  }),
});
