import { getReferralFromQuery } from './getReferralFromQuery';
import { removeRefKeyFromParams } from './removeRefKeyFromParams';
import { getReferralKey, setReferralKey } from './storeReferral';

/**
 * Check if there is a referral key in the query params and save it.
 */
export function initReferralKeyUsage(): void {
  const referralParam = getReferralFromQuery() || getReferralKey();

  if (!referralParam) {
    return;
  }

  setReferralKey(referralParam);
  removeRefKeyFromParams();
}
