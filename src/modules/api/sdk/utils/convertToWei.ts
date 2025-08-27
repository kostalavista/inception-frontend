import BigNumber from 'bignumber.js';
import { toWei, Unit, unitMap } from 'web3-utils';

import { ETH_SCALE } from 'modules/common/const';

export function convertToWei(
  value: BigNumber.Value,
  scale: number = ETH_SCALE,
): string {
  const BNValue = value instanceof BigNumber ? value : new BigNumber(value);

  if (BNValue.isNaN()) {
    throw new Error('Value is not a valid number');
  }

  const units = unitMap as unknown as Record<Unit, string>;

  const unit = Object.keys(units).find(
    key => units[key as Unit] === scale.toString(),
  ) as Unit;

  if (!unit) {
    throw new Error('wrong unit');
  }

  return toWei(BNValue.toString(), unit);
}
