import BigNumber from 'bignumber.js';

import { getAllLstAPRs, OTokenToRestake, TTokenToRestake } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

type LstAPRs = Record<TTokenToRestake, BigNumber>;

const DEFAULT_APR = new BigNumber(4);

export const defaultLstAPRs = Object.values<TTokenToRestake>(
  OTokenToRestake,
).reduce((acc, token) => {
  acc[token] = DEFAULT_APR;
  return acc;
}, {} as LstAPRs);

export const { useGetLstAPRQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getLstAPR: build.query<LstAPRs, void>({
      queryFn: queryFnNotifyWrapper<void, never, LstAPRs>(
        async () => {
          return {
            data: await getAllLstAPRs(),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-staking-apr')),
      ),
    }),
  }),
});
