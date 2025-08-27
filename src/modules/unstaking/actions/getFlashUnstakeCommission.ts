import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { getFlashWithdrawFee, TInceptionToken } from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

type TArgs = {
  amount: BigNumber;
  token: TInceptionToken;
  chainId: EEthereumNetworkId;
};

type TResult = BigNumber;

export const { useGetFlashUnstakeCommissionQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getFlashUnstakeCommission: build.query<TResult, TArgs>({
      queryFn: queryFnNotifyWrapper<TArgs, never, TResult>(
        async ({ amount, token, chainId }) => {
          return {
            data: await getFlashWithdrawFee(token, amount, chainId),
          };
        },
        error =>
          getExtendedErrorText(
            error,
            t('request-error.get-flash-unstake-commission'),
          ),
      ),
    }),
  }),
});
