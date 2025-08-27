import BigNumber from 'bignumber.js';

import { convertFromWei } from '../utils/convertFromWei';
import { getReadProvider } from '../utils/getReadProvider';
import { getGenesisTokenContract } from './contract';

/**
 * @return {Promise<BigNumber>} calculated amount of genETH token in ETH
 */
export async function getGenETHTokenRatio(): Promise<BigNumber> {
  const provider = await getReadProvider();
  const contract = getGenesisTokenContract(provider);

  const ratio = await contract.methods.ratio().call();

  return convertFromWei(ratio);
}
