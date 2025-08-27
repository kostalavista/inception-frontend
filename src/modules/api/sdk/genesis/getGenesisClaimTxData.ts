import BigNumber from 'bignumber.js';

import { TReadProvider } from '../types';
import { convertFromWei } from '../utils/convertFromWei';
import { GENESIS_CLAIM_EVENT_NAME } from './const';
import { getGenesisPoolContract } from './contract';

interface IGetClaimTxDataArgs {
  provider: TReadProvider;
  /** Claimer address */
  from: string;
  blockNumber: number;
}

export interface IClaimTxData {
  amount: BigNumber;
}

export const getGenesisClaimTxData = async ({
  from,
  blockNumber,
  provider,
}: IGetClaimTxDataArgs): Promise<IClaimTxData> => {
  const pastEventsProps = {
    fromBlock: blockNumber,
    toBlock: blockNumber,
    filter: { claimer: from, caller: from },
  };

  const contract = getGenesisPoolContract(provider);

  const [claimEvent] = await contract.getPastEvents(
    GENESIS_CLAIM_EVENT_NAME,
    pastEventsProps,
  );

  if (!claimEvent) {
    throw new Error('No claim events found');
  }

  const { value } = claimEvent.returnValues;

  return {
    amount: convertFromWei(value),
  };
};
