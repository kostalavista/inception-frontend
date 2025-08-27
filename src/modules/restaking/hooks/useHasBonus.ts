import { TInceptionToken, TTokenToRestake } from 'modules/api';
import { ACTION_CACHE_TIME, ZERO } from 'modules/common/const';
import { MIN_RESTAKING_AMOUNT } from 'modules/restaking/const';

import { useGetDepositBonusQuery } from '../actions/getDepositBonus';

export function useHasBonus(token: TTokenToRestake | TInceptionToken): boolean {
  const { data: bonus } = useGetDepositBonusQuery(
    {
      token,
      amount: MIN_RESTAKING_AMOUNT,
    },
    {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
    },
  );

  return !!bonus?.isGreaterThan(ZERO);
}
