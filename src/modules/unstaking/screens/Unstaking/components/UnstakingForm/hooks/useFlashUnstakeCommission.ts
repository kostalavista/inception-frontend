import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { OWithdrawMethod, TInceptionToken, TWithdrawMethod } from 'modules/api';
import { ACTION_CACHE_TIME, ZERO } from 'modules/common/const';
import { useGetFlashUnstakeCommissionQuery } from 'modules/unstaking/actions/getFlashUnstakeCommission';

interface IFlashUnstakeCommission {
  commission: BigNumber;
  isLoading: boolean;
}

interface IUseFlashUnstakeCommissionProps {
  token: TInceptionToken;
  method: TWithdrawMethod;
  amount?: string;
  flashCapacity: BigNumber;
  chainId: EEthereumNetworkId;
}

export function useFlashUnstakeCommission({
  token,
  amount: amountValue,
  method,
  flashCapacity,
  chainId,
}: IUseFlashUnstakeCommissionProps): IFlashUnstakeCommission {
  const amount = amountValue ? new BigNumber(amountValue) : ZERO;

  const skip =
    method === OWithdrawMethod.withdraw ||
    amount.isZero() ||
    amount.gt(flashCapacity);

  const { data: commission = ZERO, isFetching } =
    useGetFlashUnstakeCommissionQuery(
      { token, amount, chainId },
      {
        refetchOnMountOrArgChange: ACTION_CACHE_TIME,
        skip,
      },
    );

  return {
    commission: skip ? ZERO : commission,
    isLoading: isFetching,
  };
}
