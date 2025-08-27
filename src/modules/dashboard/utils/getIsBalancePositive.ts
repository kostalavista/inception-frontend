import { ZERO } from 'modules/common/const';

const MIN_VALUEABLE_BALANCE = '0.0000001';

export const getIsBalancePositive = (balance = ZERO): boolean =>
  balance.isGreaterThan(MIN_VALUEABLE_BALANCE);
