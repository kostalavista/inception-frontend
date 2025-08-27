import { EEthereumNetworkId } from '@ankr.com/provider';

import { TOTAL_UNSTAKING_PERIOD } from 'modules/common/const';

import { BLOCKS_PER_DAY, UNSTAKE_EVENT_NAME } from './const';
import { getVaultContract } from './contract';
import { getGenesisLastUnstakeDate } from './genesis/getGenesisLastUnstakeDate';
import {
  OInceptionToken,
  OTokenToRestake,
  TInceptionToken,
  TTokenToRestake,
  TWriteProvider,
} from './types';
import { getNetworkConfig } from './utils/getNetworkConfig';
import { getPastEvents } from './utils/getPastEvents';
import { getReadProvider } from './utils/getReadProvider';

const UNSTAKE_PERIOD_MULTIPLIER = 2;

/**
 * @return {Promise<Date>} - Date of the last unstake.
 */
export const getLastUnstakeDate = async (
  provider: TWriteProvider,
  token: TInceptionToken | TTokenToRestake,
  chainId: EEthereumNetworkId,
): Promise<Date | null> => {
  if (token === OTokenToRestake.ETH || token === OInceptionToken.inETH) {
    return getGenesisLastUnstakeDate(provider, chainId);
  }

  const { currentAccount } = provider;
  const readProvider = await getReadProvider(chainId);
  const vaultContract = getVaultContract(readProvider, token);
  const web3 = readProvider.getWeb3();
  const latestBlockNumber = await web3.eth.getBlockNumber();
  const startBlock =
    latestBlockNumber -
    BLOCKS_PER_DAY * TOTAL_UNSTAKING_PERIOD * UNSTAKE_PERIOD_MULTIPLIER;
  const { meta } = getNetworkConfig(chainId);

  const unstakeRawEvents = await getPastEvents({
    provider: readProvider,
    startBlock,
    latestBlockNumber,
    contract: vaultContract,
    eventName: UNSTAKE_EVENT_NAME,
    blockchain: meta.blockchain,
    filter: { receiver: currentAccount },
  });

  //  get last unstake event by timestamp
  const lastUnstakeEvent = unstakeRawEvents.sort(
    (a, b) => b.timestamp - a.timestamp,
  )[0];

  if (!lastUnstakeEvent) {
    return null;
  }

  return new Date(lastUnstakeEvent.timestamp);
};
