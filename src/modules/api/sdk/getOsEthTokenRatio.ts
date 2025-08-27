import BigNumber from 'bignumber.js';

import { StaderStakePoolsManagerABI } from '../abi';
import { convertFromWei } from './utils/convertFromWei';
import { convertNumberToHex } from './utils/convertNumberToHex';
import { getNetworkConfig } from './utils/getNetworkConfig';
import { getReadProvider } from './utils/getReadProvider';

const ONE = convertNumberToHex(1);

/**
 * Returns the calculated amount of osETH token in ETH.
 *
 * @return {Promise<BigNumber>} Ratio of osETH to ETH
 */
export async function getOsEthTokenRatio(): Promise<BigNumber> {
  const provider = await getReadProvider();

  const {
    contracts: { osETHPool },
  } = getNetworkConfig(provider.currentChain);

  const tokenPool = provider.createContract(
    StaderStakePoolsManagerABI,
    osETHPool,
  );

  const ratio = await tokenPool.methods.convertToAssets(ONE).call();

  return convertFromWei(ratio);
}
