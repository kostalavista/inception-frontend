import Cookies from 'js-cookie';

import { REFERRAL_COOKIE, REFERRAL_COOKIE_LIFETIME } from '../const';

/**
 * Saves referral param to cookies. If param is empty, remove it.
 *
 * @param refferalParam - referral param
 * @returns void
 */
export function setReferralKey(refferalParam?: string): void {
  if (!refferalParam) {
    Cookies.remove(REFERRAL_COOKIE);
    return;
  }

  Cookies.set(REFERRAL_COOKIE, refferalParam, {
    expires: REFERRAL_COOKIE_LIFETIME,
  });
}

/**
 * @returns referral param from cookies
 */
export function getReferralKey(): string | undefined {
  return Cookies.get(REFERRAL_COOKIE);
}
// yarn add @types/js-cookie -D
