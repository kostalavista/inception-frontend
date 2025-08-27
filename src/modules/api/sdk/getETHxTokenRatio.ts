import BigNumber from 'bignumber.js';

import { StaderStakePoolsManagerABI } from '../abi';
import { convertFromWei } from './utils/convertFromWei';
import { convertNumberToHex } from './utils/convertNumberToHex';
import { getNetworkConfig } from './utils/getNetworkConfig';
import { getReadProvider } from './utils/getReadProvider';

const ONE = convertNumberToHex(1);

/**
 * Returns the calculated amount of ETHx token in ETH.
 *
 * @return {Promise<BigNumber>} Ratio of ETHx to ETH
 */
export async function getETHxTokenRatio(): Promise<BigNumber> {
  const provider = await getReadProvider();

  const {
    contracts: { ETHxPool },
  } = getNetworkConfig(provider.currentChain);

  const tokenPool = provider.createContract(
    StaderStakePoolsManagerABI,
    ETHxPool,
  );

  const ratio = await tokenPool.methods.convertToAssets(ONE).call();

  return convertFromWei(ratio);
}
