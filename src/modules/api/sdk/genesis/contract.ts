import Contract from 'web3-eth-contract';

import { genETHPoolABI, genETHTokenABI } from '../../abi';
import { TProvider } from '../types';
import { getNetworkConfig } from '../utils/getNetworkConfig';

export function getGenesisTokenContract(provider: TProvider): Contract {
  const {
    contracts: { inETHToken },
  } = getNetworkConfig(provider.currentChain);

  return provider.createContract(genETHTokenABI, inETHToken);
}

export function getGenesisPoolContract(provider: TProvider): Contract {
  const {
    contracts: { inETHPool },
  } = getNetworkConfig(provider.currentChain);

  return provider.createContract(genETHPoolABI, inETHPool);
}
