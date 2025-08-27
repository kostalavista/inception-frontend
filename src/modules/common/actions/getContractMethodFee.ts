import BigNumber from 'bignumber.js';

import { getContractMethodFee } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

export const { useGetContractMethodFeeQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getContractMethodFee: build.query<BigNumber, number>({
      queryFn: queryFnNotifyWrapper<number, never, BigNumber>(
        async estimatedGas => {
          return {
            data: await getContractMethodFee(estimatedGas),
          };
        },
        error =>
          getExtendedErrorText(
            error,
            t('request-error.get-contract-method-fee'),
          ),
      ),
    }),
  }),
});
