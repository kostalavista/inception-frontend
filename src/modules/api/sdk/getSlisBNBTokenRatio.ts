import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { ListaStakeManagerABI } from '../abi';
import { convertFromWei } from './utils/convertFromWei';
import { convertNumberToHex } from './utils/convertNumberToHex';
import { getNetworkConfig } from './utils/getNetworkConfig';
import { getReadProvider } from './utils/getReadProvider';

const ONE = convertNumberToHex(1);

/**
 * Returns the calculated amount of slisBNB token in BNB.
 *
 * @return {Promise<BigNumber>} Ratio of slisBNB to BNB
 */
export async function getSlisBNBTokenRatio(): Promise<BigNumber> {
  const provider = await getReadProvider(EEthereumNetworkId.smartchain);

  const {
    contracts: { slisBNBPool },
  } = getNetworkConfig(provider.currentChain);

  const tokenPool = provider.createContract(ListaStakeManagerABI, slisBNBPool);

  const ratio = await tokenPool.methods.convertBnbToSnBnb(ONE).call();

  return convertFromWei(ratio);
}
