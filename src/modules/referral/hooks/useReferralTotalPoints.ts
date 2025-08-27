import { useMemo } from 'react';
import BigNumber from 'bignumber.js';

import { useProviderConnect } from 'modules/auth';

import { useGetReferralListQuery } from '../actions/getReferralList';

interface IUseReferralTotalPoints {
  data: BigNumber;
  isLoading: boolean;
}

export function useReferralTotalPoints(): IUseReferralTotalPoints {
  const { address = '', isConnected } = useProviderConnect();

  const { data: referrals = [], isLoading } = useGetReferralListQuery(
    { code: address },
    { skip: !isConnected || !address },
  );

  return useMemo(
    () => ({
      data: referrals.reduce(
        (value, referral) => value.plus(referral.points),
        new BigNumber(0),
      ),
      isLoading,
    }),
    [referrals, isLoading],
  );
}
