import { EEthereumNetworkId } from '@ankr.com/provider';
import { Milliseconds } from '@ankr.com/utils';
import BigNumber from 'bignumber.js';

import { TInceptionToken, TWithdrawMethod } from 'modules/api';
import { useProviderConnect } from 'modules/auth';
import { useGetTokenBalanceQuery } from 'modules/common/actions/getTokenBalance';
import { ACTION_CACHE_TIME, ZERO } from 'modules/common/const';
import { useGetUnstakeFeeQuery } from 'modules/unstaking/actions/getUnstakeFee';

const FEE_UPDATE_TIMEOUT: Milliseconds = 10_000;

interface IUnstakingFeeFixed {
  feeAmount?: BigNumber;
  isLoading: boolean;
}

interface IUseUnstakingFeeProps {
  token: TInceptionToken;
  method: TWithdrawMethod;
  amount?: string;
  flashCapacity: BigNumber;
  chainId: EEthereumNetworkId;
}

export const useUnstakingFee = ({
  token,
  method,
  amount: amountString,
  flashCapacity,
  chainId,
}: IUseUnstakingFeeProps): IUnstakingFeeFixed => {
  const { isConnected } = useProviderConnect();

  const amount = amountString ? new BigNumber(amountString) : ZERO;

  const { data: balance = ZERO } = useGetTokenBalanceQuery(
    { token, chainId },
    {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
      skip: !isConnected,
    },
  );

  const { isFetching: isLoading, data: feeAmount } = useGetUnstakeFeeQuery(
    { amount, token, method, chainId },
    {
      pollingInterval: FEE_UPDATE_TIMEOUT,
      skip: amount.isZero() || amount.gt(flashCapacity) || amount.gt(balance),
      refetchOnMountOrArgChange: true,
    },
  );

  return {
    feeAmount,
    isLoading,
  };
};
