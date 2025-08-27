import {
  CLAIM_EVENT_NAME,
  FLASH_UNSTAKE_EVENT_NAME,
  getInceptionToken,
  RESTAKE_EVENT_NAME,
  THistoryAmount,
  TTokenToRestake,
  UNSTAKE_EVENT_NAME,
} from 'modules/api';
import {
  GENESIS_CLAIM_EVENT_NAME,
  GENESIS_FLASH_UNSTAKE_EVENT_NAME,
  GENESIS_STAKE_EVENT_NAME,
  GENESIS_UNSTAKE_EVENT_NAME,
} from 'modules/api/sdk/genesis/const';
import { DECIMAL_PLACES } from 'modules/common/const';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { t } from 'modules/i18n';

const UNDEFINED_AMOUNT = '-';

interface IuseEventAmounts {
  sent: string;
  received: string;
}

export const useEventAmounts = (
  amounts: THistoryAmount,
  eventName: string,
  token: TTokenToRestake,
): IuseEventAmounts => {
  const nativeAmount = t('unit.token-value', {
    token: getTokenNameById(token),
    value: amounts.nativeAmount?.decimalPlaces(DECIMAL_PLACES).toFormat(),
  });

  const inceptionAmount = t('unit.token-value', {
    token: getTokenNameById(getInceptionToken(token)),
    value: amounts.inceptionAmount?.decimalPlaces(DECIMAL_PLACES).toFormat(),
  });

  switch (eventName) {
    case RESTAKE_EVENT_NAME:
    case GENESIS_STAKE_EVENT_NAME:
      return {
        sent: nativeAmount,
        received: inceptionAmount,
      };

    case UNSTAKE_EVENT_NAME:
    case GENESIS_UNSTAKE_EVENT_NAME:
    case FLASH_UNSTAKE_EVENT_NAME:
    case GENESIS_FLASH_UNSTAKE_EVENT_NAME:
      return {
        sent: inceptionAmount,
        received: nativeAmount,
      };

    case CLAIM_EVENT_NAME:
    case GENESIS_CLAIM_EVENT_NAME:
      return {
        sent: UNDEFINED_AMOUNT,
        received: nativeAmount,
      };

    default:
      return {
        sent: UNDEFINED_AMOUNT,
        received: UNDEFINED_AMOUNT,
      };
  }
};
