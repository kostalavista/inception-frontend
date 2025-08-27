import { EEthereumNetworkId } from '@ankr.com/provider';

import { TOTAL_UNSTAKING_PERIOD } from 'modules/common/const';

import { BLOCKS_PER_DAY } from '../const';
import { TWriteProvider } from '../types';
import { getNetworkConfig } from '../utils/getNetworkConfig';
import { getPastEvents } from '../utils/getPastEvents';
import { getReadProvider } from '../utils/getReadProvider';
import { GENESIS_UNSTAKE_EVENT_NAME } from './const';
import { getGenesisPoolContract } from './contract';

const UNSTAKE_PERIOD_MULTIPLIER = 2;

/**
 * @return {Promise<Date>} - Date of the last unstake.
 */
export const getGenesisLastUnstakeDate = async (
  provider: TWriteProvider,
  chainId: EEthereumNetworkId,
): Promise<Date | null> => {
  const { currentAccount } = provider;
  const readProvider = await getReadProvider();
  const { meta } = getNetworkConfig(chainId);

  const contract = getGenesisPoolContract(readProvider);

  const web3 = readProvider.getWeb3();
  const latestBlockNumber = await web3.eth.getBlockNumber();
  const startBlock =
    latestBlockNumber -
    BLOCKS_PER_DAY * TOTAL_UNSTAKING_PERIOD * UNSTAKE_PERIOD_MULTIPLIER;

  const unstakeRawEvents = await getPastEvents({
    provider: readProvider,
    startBlock,
    latestBlockNumber,
    contract,
    eventName: GENESIS_UNSTAKE_EVENT_NAME,
    blockchain: meta.blockchain,
    filter: { receiver: currentAccount },
  });

  const lastUnstakeEvent = unstakeRawEvents.sort(
    (a, b) => b.timestamp - a.timestamp,
  )[0];

  if (!lastUnstakeEvent) {
    return null;
  }

  return new Date(lastUnstakeEvent.timestamp);
};
