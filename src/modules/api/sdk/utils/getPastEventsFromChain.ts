import pLimit from 'p-limit';
import Contract, { EventData } from 'web3-eth-contract';

interface IGetPastEventsFromChainProps {
  eventName: string;
  contract: Contract;
  startBlock: number;
  latestBlockNumber: number;
  filter?: Record<string, string | number | string[] | number[]>;
  range?: number;
  requestLimit?: number;
}

export async function getPastEventsFromChain(
  options: IGetPastEventsFromChainProps,
): Promise<EventData[]> {
  const {
    eventName,
    startBlock,
    latestBlockNumber,
    contract,
    range = 3000,
    requestLimit = 20,
    ...restOptions
  } = options;

  const promises: Promise<EventData[]>[] = [];
  const limit = pLimit(requestLimit);

  for (
    let fromBlock = startBlock;
    fromBlock <= latestBlockNumber;
    fromBlock += range
  ) {
    const toBlock = Math.min(fromBlock + range - 1, latestBlockNumber);

    promises.push(
      limit(() =>
        contract.getPastEvents(eventName, {
          fromBlock,
          toBlock,
          ...restOptions,
        }),
      ),
    );
  }

  const events = await Promise.all(promises);

  return events.flat();
}
