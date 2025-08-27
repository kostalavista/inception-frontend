import BigNumber from 'bignumber.js';

import { ZERO } from 'modules/common/const';
import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';

import { FLASH_UNSTAKE_EVENT_NAME, UNSTAKE_EVENT_NAME } from './const';
import { getVaultContract } from './contract';
import { getGenesisUnstakeTxData } from './genesis/getGenesisUnstakeTxData';
import {
  IUnstakeEventReturnValues,
  OInceptionToken,
  OWithdrawMethod,
  TInceptionToken,
  TReadProvider,
  TWithdrawMethod,
} from './types';
import { convertFromWei } from './utils/convertFromWei';

export interface IUnstakeTxData {
  inceptionAmount: BigNumber;
  nativeTokenAmount: BigNumber;
  fee: BigNumber;
  withdrawMethod: TWithdrawMethod;
}

interface IGetUnstakeTxDataArgs {
  provider: TReadProvider;
  blockNumber: number;
  from: string;
  token: TInceptionToken;
}

export const getUnstakeTxData = async ({
  provider,
  from,
  blockNumber,
  token,
}: IGetUnstakeTxDataArgs): Promise<IUnstakeTxData> => {
  const isHomechain = isTokenHomechain(provider.currentChain, token);

  if (isHomechain && token === OInceptionToken.inETH) {
    return getGenesisUnstakeTxData({ provider, from, blockNumber });
  }

  const pastEventsProps = {
    fromBlock: blockNumber,
    toBlock: blockNumber,
    filter: { receiver: from },
  };

  const vaultContract = getVaultContract(provider, token);

  const [unstakeEvent] = !isHomechain
    ? []
    : await vaultContract.getPastEvents(UNSTAKE_EVENT_NAME, pastEventsProps);

  const [flashUnstakeEvent] = await vaultContract.getPastEvents(
    FLASH_UNSTAKE_EVENT_NAME,
    pastEventsProps,
  );

  if (!unstakeEvent && !flashUnstakeEvent) {
    throw new Error('No unstake events found');
  }

  const event = unstakeEvent || flashUnstakeEvent;

  const { amount, iShares, fee } =
    event.returnValues as IUnstakeEventReturnValues;

  return {
    inceptionAmount: convertFromWei(iShares),
    nativeTokenAmount: convertFromWei(amount),
    fee: fee ? convertFromWei(fee) : ZERO,
    withdrawMethod: unstakeEvent
      ? OWithdrawMethod.withdraw
      : OWithdrawMethod.flashWithdraw,
  };
};
