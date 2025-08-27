import BigNumber from 'bignumber.js';

import { CLAIM_EVENT_NAME } from './const';
import { getVaultContract } from './contract';
import { getGenesisClaimTxData } from './genesis/getGenesisClaimTxData';
import {
  IClaimEventReturnValues,
  OTokenToRestake,
  TReadProvider,
  TTokenToRestake,
} from './types';
import { convertFromWei } from './utils/convertFromWei';

interface IGetClaimTxDataArgs {
  provider: TReadProvider;
  /** Claimer address */
  from: string;
  blockNumber: number;
  token: TTokenToRestake;
}

export interface IClaimTxData {
  amount: BigNumber;
}

export const getClaimTxData = async ({
  from,
  blockNumber,
  provider,
  token,
}: IGetClaimTxDataArgs): Promise<IClaimTxData> => {
  if (token === OTokenToRestake.ETH) {
    return getGenesisClaimTxData({ from, blockNumber, provider });
  }

  const pastEventsProps = {
    fromBlock: blockNumber,
    toBlock: blockNumber,
    filter: { receiver: from },
  };

  const vaultContract = getVaultContract(provider, token);

  const [claimEvent] = await vaultContract.getPastEvents(
    CLAIM_EVENT_NAME,
    pastEventsProps,
  );

  if (!claimEvent) {
    throw new Error('No claim events found');
  }

  const { amount } = claimEvent.returnValues as IClaimEventReturnValues;

  return {
    amount: convertFromWei(amount),
  };
};
