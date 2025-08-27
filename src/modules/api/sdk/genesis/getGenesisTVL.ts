import BigNumber from 'bignumber.js';

import { getApiConfig } from 'modules/common/apiConfig';

import { convertFromWei } from '../utils/convertFromWei';
import { getReadProvider } from '../utils/getReadProvider';
import { getGenesisTokenContract } from './contract';

export async function getGenesisTVL(): Promise<BigNumber> {
  const { apiBaseUrl } = getApiConfig();

  const url = `${apiBaseUrl}/tvl`;

  const response = await fetch(url);
  const result: number = await response.json();

  return new BigNumber(result);
}

export async function getGenesisTVLFromContract(): Promise<BigNumber> {
  const provider = await getReadProvider();
  const contract = getGenesisTokenContract(provider);

  const totalSupply = await contract.methods.totalSupply().call();
  const tvl = await contract.methods.convertToShares(totalSupply).call();

  return convertFromWei(tvl);
}
