import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import {
  getBridgeDepositFee,
  getWriteProvider,
  TInceptionToken,
} from 'modules/api';
import { getExtendedErrorText } from 'modules/common/utils/getExtendedErrorText';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { t } from 'modules/i18n';
import { web3Api } from 'store/web3Api';

type TArgs = {
  amount: BigNumber;
  token: TInceptionToken;
  destinationChain: EEthereumNetworkId;
  receiver: string;
  isXERC20: boolean;
};

type TResult = BigNumber;

export const { useGetBridgeFeeQuery } = web3Api.injectEndpoints({
  endpoints: build => ({
    getBridgeFee: build.query<TResult, TArgs>({
      queryFn: queryFnNotifyWrapper<TArgs, never, TResult>(
        async ({ amount, token, destinationChain, receiver, isXERC20 }) => {
          const provider = await getWriteProvider();
          return {
            data: await getBridgeDepositFee({
              provider,
              amount,
              token,
              destinationChain,
              receiver,
              isXERC20,
            }),
          };
        },
        error =>
          getExtendedErrorText(error, t('request-error.get-unstake-fee')),
      ),
    }),
  }),
});
