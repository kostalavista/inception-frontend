import { getEthConfig } from 'modules/common/ethConfig';

/**
 * @param {number} chainId
 * @returns {boolean} - true if the chainId is the expected one
 */
export function isValidNetwork(chainId: number): boolean {
  return chainId in getEthConfig();
}
