import BigNumber from 'bignumber.js';

import { ZERO } from 'modules/common/const';

import { OWithdrawMethod, TReadProvider, TWithdrawMethod } from '../types';
import { convertFromWei } from '../utils/convertFromWei';
import {
  GENESIS_FLASH_UNSTAKE_EVENT_NAME,
  GENESIS_UNSTAKE_EVENT_NAME,
} from './const';
import { getGenesisPoolContract } from './contract';
import {
  IFlashUnstakeEventReturnValues,
  IUnstakeEventReturnValues,
} from './types';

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
}

type IUnstakeFlashUnstakeReturnValues = Required<
  Pick<
    IUnstakeEventReturnValues,
    Extract<
      keyof IUnstakeEventReturnValues,
      keyof IFlashUnstakeEventReturnValues
    >
  >
> &
  Partial<IUnstakeEventReturnValues & IFlashUnstakeEventReturnValues>;

export const getGenesisUnstakeTxData = async ({
  provider,
  from,
  blockNumber,
}: IGetUnstakeTxDataArgs): Promise<IUnstakeTxData> => {
  const pastEventsProps = {
    fromBlock: blockNumber,
    toBlock: blockNumber,
    filter: { to: from },
  };

  const contract = getGenesisPoolContract(provider);

  const [[unstakeEvent], [flashUnstakeEvent]] = await Promise.all([
    contract.getPastEvents(GENESIS_UNSTAKE_EVENT_NAME, pastEventsProps),
    contract.getPastEvents(GENESIS_FLASH_UNSTAKE_EVENT_NAME, pastEventsProps),
  ]);

  if (!unstakeEvent && !flashUnstakeEvent) {
    throw new Error('No unstake events found');
  }

  const event = unstakeEvent || flashUnstakeEvent;

  const { amount, shares, fee } =
    event.returnValues as IUnstakeFlashUnstakeReturnValues;

  return {
    inceptionAmount: convertFromWei(shares),
    nativeTokenAmount: convertFromWei(amount),
    fee: fee ? convertFromWei(fee) : ZERO,
    withdrawMethod: OWithdrawMethod.withdraw,
  };
};
