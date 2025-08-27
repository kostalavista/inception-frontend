import { getPastEvents as getPastEventsFromAPI } from '@ankr.com/advanced-api';
import { TBlockchain } from '@ankr.com/advanced-api/src/api/getLogs/types';
import { Contract, Filter } from 'web3-eth-contract';

import { BlocksManager } from 'modules/api/BlocksManager';
import { getApiConfig } from 'modules/common/apiConfig';

import { IPastEventData, TProvider } from '../types';
import { getPastEventsFromChain } from './getPastEventsFromChain';

const KNOWN_BLOCKCHAIN = [
  'arbitrum',
  'avalanche',
  'avalanche_fuji',
  'bsc',
  'eth',
  'eth_goerli',
  'fantom',
  'polygon',
  'syscoin',
  'optimism',
];

export type TPastEventData = Omit<IPastEventData, 'id' | 'removed'>;

/**
 * Internal params for getting past events
 */
export interface IGetPastEventsArgs {
  provider: TProvider;
  contract: Contract;
  eventName: string;
  /** Start block number. */
  startBlock: number;
  /** End block number. */
  latestBlockNumber: number;
  /** Filter for events. */
  filter?: Filter;
  blockchain: TBlockchain | string;
}

/**
 * Internal function to get past events from indexed logs API.
 *
 * @returns {Promise<TPastEventData[]>} - Array of events
 */
export const getPastEvents = async ({
  contract,
  eventName,
  filter,
  latestBlockNumber,
  provider,
  startBlock,
  blockchain,
}: IGetPastEventsArgs): Promise<TPastEventData[]> => {
  const web3 = provider.getWeb3();
  const { AAPIBaseUrl } = getApiConfig();

  const isAdvancedApi = KNOWN_BLOCKCHAIN.some(value => value === blockchain);

  const pastEvents = isAdvancedApi
    ? await getPastEventsFromAPI({
        apiUrl: AAPIBaseUrl,
        contract,
        eventName,
        filter,
        web3,
        blockchain: blockchain as TBlockchain,
        fromBlock: startBlock,
        toBlock: latestBlockNumber,
      })
    : await getPastEventsFromChain({
        eventName,
        filter,
        startBlock,
        latestBlockNumber,
        contract,
      });

  const blockNumbers = pastEvents.map(event => event.blockNumber);

  const blocksManager = BlocksManager.getInstance();
  const blocks = await blocksManager.getBlocks(web3, blockNumbers);

  const blockTimestamps = new Map(
    blocks.map(block => [block.number, +block.timestamp * 1_000]),
  );

  return pastEvents
    .map<TPastEventData>(event => ({
      ...event,
      timestamp: blockTimestamps.get(event.blockNumber) ?? 0,
    }))
    .sort((a, b) => b.timestamp - a.timestamp);
};
