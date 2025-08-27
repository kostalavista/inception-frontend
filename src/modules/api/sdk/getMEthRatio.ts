import BigNumber from 'bignumber.js';

import { MEthPoolABI } from '../abi';
import { convertFromWei } from './utils/convertFromWei';
import { convertNumberToHex } from './utils/convertNumberToHex';
import { getNetworkConfig } from './utils/getNetworkConfig';
import { getReadProvider } from './utils/getReadProvider';

const ONE = convertNumberToHex(1);

/**
 * @return {Promise<BigNumber>} calculated amount of mETH token in ETH
 */
export async function getMEthRatio(): Promise<BigNumber> {
  const provider = await getReadProvider();
  const {
    contracts: { mEthPool },
  } = getNetworkConfig(provider.currentChain);

  const tokenPool = provider.createContract(MEthPoolABI, mEthPool);

  const ratio = await tokenPool.methods.mETHToETH(ONE).call();

  return convertFromWei(ratio);
}
