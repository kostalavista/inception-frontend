import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { getUniqueId } from 'modules/common/utils/getUniqueId';

export const WalletCacheTags = {
  account: `account-${getUniqueId()}`,
};

export const CommonCacheTags = {
  tokenBalance: `token-balance-${getUniqueId()}`,
  eigenBalance: `eigen-balance-${getUniqueId()}`,
  minAmount: `minAmount-${getUniqueId()}`,
};

export const DashboardCacheTags = {
  pendingUstakes: `pending-unstakes-${getUniqueId()}`,
  isAbleToClaim: `is-able-to-claim-${getUniqueId()}`,
  lastUnstakeDate: `last-unstake-date-${getUniqueId()}`,
  history: `history-${getUniqueId()}`,
};

export const DeFiCacheTags = {
  defiPools: `defi-pools-${getUniqueId()}`,
};

export const RestakingCacheTags = {
  allowance: `allowance-${getUniqueId()}`,
};

export const BridgeCacheTags = {
  allowance: `allowance-bridge-${getUniqueId()}`,
};

export const InvestorCacheTags = {
  inviteStatus: `investor-invite-status-${getUniqueId()}`,
};

export const web3Api = createApi({
  refetchOnMountOrArgChange: true,
  baseQuery: fetchBaseQuery({
    baseUrl: '',
  }),
  endpoints: () => ({}),
  reducerPath: 'web3Api',
  tagTypes: [
    ...Object.values(WalletCacheTags),
    ...Object.values(CommonCacheTags),
    ...Object.values(DashboardCacheTags),
    ...Object.values(DeFiCacheTags),
    ...Object.values(RestakingCacheTags),
    ...Object.values(BridgeCacheTags),
    ...Object.values(InvestorCacheTags),
  ],
});
