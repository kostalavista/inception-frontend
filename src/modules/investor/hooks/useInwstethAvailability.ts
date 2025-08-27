import { useProviderConnect } from 'modules/auth';
import { availableTokens } from 'modules/common/featureConfig';

import { useGetInvestorInviteStatusQuery } from '../actions/getInvestorInviteStatus';

export function useInwstethAvailability(): boolean {
  const { isConnected } = useProviderConnect();
  const { data: inviteStatus = false } = useGetInvestorInviteStatusQuery(
    undefined,
    {
      skip: !isConnected,
    },
  );

  return isConnected && availableTokens.wstETH && inviteStatus;
}
