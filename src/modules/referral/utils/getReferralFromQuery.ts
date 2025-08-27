import { REFERRAL_QUERY_KEY } from '../const';

/**
 * @returns referral key from browser query params
 */
export function getReferralFromQuery(): string | undefined {
  const params = new URLSearchParams(window.location.search);
  return params.get(REFERRAL_QUERY_KEY) ?? undefined;
}
