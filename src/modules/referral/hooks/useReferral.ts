import { useMemo } from 'react';

import { getReferralKey } from '../utils/storeReferral';

interface IReferral {
  referralCode?: string;
}

export function useReferral(): IReferral {
  const referralCode = useMemo(() => getReferralKey(), []);
  return { referralCode };
}
