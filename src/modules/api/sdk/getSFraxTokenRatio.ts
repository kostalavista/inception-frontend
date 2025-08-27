import BigNumber from 'bignumber.js';

import { getTokenContract } from './contract';
import { OTokenToRestake } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { convertNumberToHex } from './utils/convertNumberToHex';
import { getReadProvider } from './utils/getReadProvider';

const ONE = convertNumberToHex(1);

export async function getSFraxTokenRatio(): Promise<BigNumber> {
  const provider = await getReadProvider();
  const tokenContract = getTokenContract(provider, OTokenToRestake.sFRAX);
  const ratio = await tokenContract.methods.convertToAssets(ONE).call();

  return convertFromWei(ratio);
}
