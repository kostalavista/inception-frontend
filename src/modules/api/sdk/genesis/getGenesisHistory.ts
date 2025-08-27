import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { OTokenToRestake, TTokenToRestake, TWriteProvider } from '../types';
import { convertFromWei } from '../utils/convertFromWei';
import { getNetworkConfig } from '../utils/getNetworkConfig';
import { getPastEvents, TPastEventData } from '../utils/getPastEvents';
import { getReadProvider } from '../utils/getReadProvider';
import {
  GENESIS_CLAIM_EVENT_NAME,
  GENESIS_FLASH_UNSTAKE_EVENT_NAME,
  GENESIS_STAKE_EVENT_NAME,
  GENESIS_UNSTAKE_EVENT_NAME,
} from './const';
import { getGenesisPoolContract } from './contract';
import {
  IClaimEventReturnValues,
  IFlashUnstakeEventReturnValues,
  IRestakeEventReturnValues,
  IUnstakeEventReturnValues,
} from './types';

type THistoryAmount = Partial<{
  nativeAmount: BigNumber;
  inceptionAmount: BigNumber;
}>;

interface IHistoryEvent {
  date: Date;
  txHash: string;
  eventName: string;
  amounts: THistoryAmount;
  token: TTokenToRestake;
  chainId: EEthereumNetworkId;
}

export const getGenesisHistory = async (
  provider: TWriteProvider,
  chainId: EEthereumNetworkId,
): Promise<IHistoryEvent[]> => {
  const { currentAccount } = provider;
  const readProvider = await getReadProvider();
  const {
    startBlocks: { ETH: startBlock },
    meta,
  } = getNetworkConfig(chainId);
  const contract = getGenesisPoolContract(readProvider);

  const web3 = readProvider.getWeb3();
  const latestBlockNumber = await web3.eth.getBlockNumber();

  const stakeRawEvents = await getPastEvents({
    provider: readProvider,
    startBlock,
    latestBlockNumber,
    contract,
    eventName: GENESIS_STAKE_EVENT_NAME,
    blockchain: meta.blockchain,
    filter: { staker: currentAccount },
  });

  const unstakeRawEvents = await getPastEvents({
    provider: readProvider,
    startBlock,
    latestBlockNumber,
    contract,
    eventName: GENESIS_UNSTAKE_EVENT_NAME,
    blockchain: meta.blockchain,
    filter: { to: currentAccount },
  });

  const flashUnstakeRawEvents = await getPastEvents({
    provider: readProvider,
    startBlock,
    latestBlockNumber,
    contract,
    eventName: GENESIS_FLASH_UNSTAKE_EVENT_NAME,
    blockchain: meta.blockchain,
    filter: { receiver: currentAccount },
  });

  const claimRawEvents = await getPastEvents({
    provider: readProvider,
    startBlock,
    latestBlockNumber,
    contract,
    eventName: GENESIS_CLAIM_EVENT_NAME,
    blockchain: meta.blockchain,
    filter: { claimer: currentAccount, caller: currentAccount },
  });

  const sortedRawHistory = [
    ...stakeRawEvents,
    ...unstakeRawEvents,
    ...flashUnstakeRawEvents,
    ...claimRawEvents,
  ].sort((a, b) => b.timestamp - a.timestamp);

  const history = sortedRawHistory.map(e =>
    mapPastEvent(e, OTokenToRestake.ETH, chainId),
  );

  return history;
};

function mapPastEvent(
  rawPastEvent: TPastEventData,
  token: TTokenToRestake,
  chainId: EEthereumNetworkId,
): IHistoryEvent {
  const { event, timestamp, transactionHash } = rawPastEvent;
  const date = new Date(timestamp);
  const txHash = transactionHash;
  const amounts = getAmountsFromEvent(rawPastEvent);

  return {
    date,
    txHash,
    eventName: event,
    amounts,
    token,
    chainId,
  };
}

function getAmountsFromEvent(rawPastEvent: TPastEventData): THistoryAmount {
  switch (rawPastEvent.event) {
    case GENESIS_STAKE_EVENT_NAME:
      return getAmountsForRestake(rawPastEvent);

    case GENESIS_UNSTAKE_EVENT_NAME:
      return getAmountsForUnstake(rawPastEvent);

    case GENESIS_FLASH_UNSTAKE_EVENT_NAME:
      return getAmountsForFlashUnstake(rawPastEvent);

    case GENESIS_CLAIM_EVENT_NAME:
      return getAmountsForClaim(rawPastEvent);

    default:
      throw new Error('Unable to get amounts from event. Unknown event.');
  }
}

function getAmountsForRestake(rawPastEvent: TPastEventData): THistoryAmount {
  const { shares, amount } =
    rawPastEvent.returnValues as IRestakeEventReturnValues;

  return {
    nativeAmount: convertFromWei(amount),
    inceptionAmount: convertFromWei(shares),
  };
}

function getAmountsForFlashUnstake(
  rawPastEvent: TPastEventData,
): THistoryAmount {
  const { amount, shares } =
    rawPastEvent.returnValues as IFlashUnstakeEventReturnValues;

  return {
    nativeAmount: convertFromWei(amount),
    inceptionAmount: convertFromWei(shares),
  };
}

function getAmountsForUnstake(rawPastEvent: TPastEventData): THistoryAmount {
  const { amount, shares } =
    rawPastEvent.returnValues as IUnstakeEventReturnValues;

  return {
    nativeAmount: convertFromWei(amount),
    inceptionAmount: convertFromWei(shares),
  };
}

function getAmountsForClaim(rawPastEvent: TPastEventData): THistoryAmount {
  const { value } = rawPastEvent.returnValues as IClaimEventReturnValues;

  return {
    nativeAmount: convertFromWei(value),
  };
}
