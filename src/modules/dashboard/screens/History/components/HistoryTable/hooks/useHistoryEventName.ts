import {
  CLAIM_EVENT_NAME,
  FLASH_UNSTAKE_EVENT_NAME,
  RESTAKE_EVENT_NAME,
  UNSTAKE_EVENT_NAME,
} from 'modules/api';
import {
  GENESIS_CLAIM_EVENT_NAME,
  GENESIS_FLASH_UNSTAKE_EVENT_NAME,
  GENESIS_STAKE_EVENT_NAME,
  GENESIS_UNSTAKE_EVENT_NAME,
} from 'modules/api/sdk/genesis/const';
import { Locale, useTranslation } from 'modules/i18n';

export const translation = {
  [Locale.en]: {
    restake: 'Restake',
    unstake: 'Unstake',
    claim: 'Claim',
    flashUnstake: 'Flash Unstake',
  },
};

/**
 * @param {string} originalEvent - original event name
 * @return {string} - event name for history that is specified in the design.
 */
export const useHistoryEventName = (originalEvent: string): string => {
  const { t, keys } = useTranslation(translation);

  switch (originalEvent) {
    case RESTAKE_EVENT_NAME:
    case GENESIS_STAKE_EVENT_NAME:
      return t(keys.restake);

    case UNSTAKE_EVENT_NAME:
    case GENESIS_UNSTAKE_EVENT_NAME:
      return t(keys.unstake);

    case FLASH_UNSTAKE_EVENT_NAME:
    case GENESIS_FLASH_UNSTAKE_EVENT_NAME:
      return t(keys.flashUnstake);

    case CLAIM_EVENT_NAME:
    case GENESIS_CLAIM_EVENT_NAME:
      return t(keys.claim);

    default:
      return originalEvent;
  }
};
