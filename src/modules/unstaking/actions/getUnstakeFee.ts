import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import {
  getWithdrawFee,
  getWriteProvider,
  TInceptionToken,
  TWithdrawMethod,
} from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

type TArgs = {
  amount: BigNumber;
  token: TInceptionToken;
  method: TWithdrawMethod;
  chainId: EEthereumNetworkId;
};

type TResult = BigNumber;

export const { useGetUnstakeFeeQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getUnstakeFee: build.query<TResult, TArgs>({
      queryFn: queryFnNotifyWrapper<TArgs, never, TResult>(
        async ({ amount, token, method, chainId }) => {
          const provider = await getWriteProvider();
          return {
            data: await getWithdrawFee({
              provider,
              amount,
              token,
              method,
              chainId,
            }),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-unstake-fee')),
      ),
    }),
  }),
});
