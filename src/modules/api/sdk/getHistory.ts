import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { ZERO_ADDRESS } from 'modules/common/const';
import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';

import {
  CLAIM_EVENT_NAME,
  FLASH_UNSTAKE_EVENT_NAME,
  RESTAKE_EVENT_NAME,
  UNSTAKE_EVENT_NAME,
} from './const';
import { getVaultContract } from './contract';
import { getGenesisHistory } from './genesis/getGenesisHistory';
import {
  IClaimEventReturnValues,
  IRestakeEventReturnValues,
  IUnstakeEventReturnValues,
  OTokenToRestake,
  TTokenToRestake,
  TWriteProvider,
} from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getNetworkConfig } from './utils/getNetworkConfig';
import { getPastEvents, TPastEventData } from './utils/getPastEvents';
import { getReadProvider } from './utils/getReadProvider';
import { getInceptionToken } from './utils/getTokenPair';
import { getVaultStartBlock } from './utils/getVaultStartBlock';

export type THistoryAmount = Partial<{
  nativeAmount: BigNumber;
  inceptionAmount: BigNumber;
}>;

export interface IHistoryEvent {
  date: Date;
  txHash: string;
  eventName: string;
  amounts: THistoryAmount;
  token: TTokenToRestake;
  chainId: EEthereumNetworkId;
}

export const getHistory = async (
  provider: TWriteProvider,
  token: TTokenToRestake,
  chainId: EEthereumNetworkId,
): Promise<IHistoryEvent[]> => {
  const inceptionToken = getInceptionToken(token);
  const isHomechain = isTokenHomechain(chainId, inceptionToken);

  if (isHomechain && token === OTokenToRestake.ETH) {
    return getGenesisHistory(provider, chainId);
  }

  const { currentAccount } = provider;

  const isOmniVault = !isHomechain;

  const readProvider = await getReadProvider(chainId);
  const vaultContract = getVaultContract(readProvider, token, isOmniVault);
  const web3 = readProvider.getWeb3();
  const latestBlockNumber = await web3.eth.getBlockNumber();
  const startBlock = getVaultStartBlock(chainId, token);
  const { meta } = getNetworkConfig(chainId);

  if (vaultContract.options.address === ZERO_ADDRESS) {
    return [];
  }

  const stakeRawEvents = await getPastEvents({
    provider: readProvider,
    startBlock,
    latestBlockNumber,
    contract: vaultContract,
    eventName: RESTAKE_EVENT_NAME,
    blockchain: meta.blockchain,
    filter: { sender: currentAccount },
  });

  const unstakeRawEvents = isOmniVault
    ? []
    : await getPastEvents({
        provider: readProvider,
        startBlock,
        latestBlockNumber,
        contract: vaultContract,
        eventName: UNSTAKE_EVENT_NAME,
        blockchain: meta.blockchain,
        filter: { receiver: currentAccount },
      });

  const flashUnstakeRawEvents = await getPastEvents({
    provider: readProvider,
    startBlock,
    latestBlockNumber,
    contract: vaultContract,
    eventName: FLASH_UNSTAKE_EVENT_NAME,
    blockchain: meta.blockchain,
    filter: { receiver: currentAccount },
  });

  const claimRawEvents = isOmniVault
    ? []
    : await getPastEvents({
        provider: readProvider,
        startBlock,
        latestBlockNumber,
        contract: vaultContract,
        eventName: CLAIM_EVENT_NAME,
        blockchain: meta.blockchain,
        filter: { receiver: currentAccount },
      });

  const sortedRawHistory = [
    ...stakeRawEvents,
    ...unstakeRawEvents,
    ...flashUnstakeRawEvents,
    ...claimRawEvents,
  ].sort((a, b) => b.timestamp - a.timestamp);

  const history = sortedRawHistory.map(e => mapPastEvent(e, token, chainId));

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
    case RESTAKE_EVENT_NAME:
      return getAmountsForRestake(rawPastEvent);

    case UNSTAKE_EVENT_NAME:
    case FLASH_UNSTAKE_EVENT_NAME:
      return getAmountsForUnstake(rawPastEvent);

    case CLAIM_EVENT_NAME:
      return getAmountsForClaim(rawPastEvent);

    default:
      throw new Error('Unable to get amounts from event. Unknown event.');
  }
}

function getAmountsForRestake(rawPastEvent: TPastEventData): THistoryAmount {
  const { iShares, amount } =
    rawPastEvent.returnValues as IRestakeEventReturnValues;

  return {
    nativeAmount: convertFromWei(amount),
    inceptionAmount: convertFromWei(iShares),
  };
}

function getAmountsForUnstake(rawPastEvent: TPastEventData): THistoryAmount {
  const { amount, iShares } =
    rawPastEvent.returnValues as IUnstakeEventReturnValues;

  return {
    nativeAmount: convertFromWei(amount),
    inceptionAmount: convertFromWei(iShares),
  };
}

function getAmountsForClaim(rawPastEvent: TPastEventData): THistoryAmount {
  const { amount } = rawPastEvent.returnValues as IClaimEventReturnValues;

  return {
    nativeAmount: convertFromWei(amount),
  };
}
