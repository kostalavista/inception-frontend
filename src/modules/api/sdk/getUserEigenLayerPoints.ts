import BigNumber from 'bignumber.js';
import Web3 from 'web3';

import { getApiConfig } from 'modules/common/apiConfig';

/**
 * Returns user's Eigen Layer points.
 *
 * @return {Promise<BigNumber>}
 */
export async function getUserEigenLayerPoints(
  account: string,
): Promise<BigNumber> {
  const { bff } = getApiConfig();

  const checkSumAddress = Web3.utils.toChecksumAddress(account);

  const url = `${bff}/sentio/user-el-points/${checkSumAddress}`;

  try {
    const response = await fetch(url);

    const res = await response.json();

    if (!response.ok) {
      throw new Error(res.message);
    }

    return new BigNumber(res.points);
  } catch (error) {
    const message =
      error instanceof Error ? `Error: ${error.message}` : 'Unknown error';
    throw new Error(message);
  }
}
