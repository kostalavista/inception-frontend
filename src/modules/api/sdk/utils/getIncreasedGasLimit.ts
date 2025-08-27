import { ETH_GAS_LIMIT_MULTIPLIER } from '../const';

/**
 * @param {number} gasLimit - gas limit
 * @return increased gas limit
 */
export function getIncreasedGasLimit(gasLimit: number): number {
  return Math.round(gasLimit * ETH_GAS_LIMIT_MULTIPLIER);
}
