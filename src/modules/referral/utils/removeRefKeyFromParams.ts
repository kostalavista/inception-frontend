import { REFERRAL_QUERY_KEY } from '../const';

/**
 * Remove referral param from query string
 */
export function removeRefKeyFromParams(): void {
  const url = new URL(window.location.href);
  url.searchParams.delete(REFERRAL_QUERY_KEY);
  window.history.replaceState({}, '', url.toString());
}
