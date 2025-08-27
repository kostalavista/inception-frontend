import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { IERC20 } from '../abi';
import { BRIDGE_DEPOSITED_EVENT_NAME } from './const';
import { getBridgeContract } from './contract';
import { OInceptionToken, TInceptionToken } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';

export const BRIDGE_NOT_FOUND_ERROR = Symbol('NOT_FOUND');
export const BRIDGE_WRONG_EVENT_ERROR = Symbol('WRONG_EVENT');

export interface IGetBridgeDepositTxDataArgs {
  chainId: EEthereumNetworkId;
  txHash: string;
}

export type TGetBridgeDepositTxDataResult =
  | {
      destinationChain: number;
      token: TInceptionToken;
      amount: BigNumber;
      sender: string;
      receiver: string;
    }
  | {
      error: typeof BRIDGE_NOT_FOUND_ERROR | typeof BRIDGE_WRONG_EVENT_ERROR;
    };

interface IBridgeDepositTxReturnValues {
  destinationChain: string;
  fromToken: string;
  toToken: string;
  amount: string;
  sender: string;
  receiver: string;
}

export const getBridgeDepositTxData = async ({
  chainId,
  txHash,
}: IGetBridgeDepositTxDataArgs): Promise<TGetBridgeDepositTxDataResult> => {
  try {
    const provider = await getReadProvider(chainId);
    const web3 = provider.getWeb3();

    const transaction = await web3.eth.getTransaction(txHash);

    if (!transaction || !transaction.blockNumber) {
      return {
        error: BRIDGE_NOT_FOUND_ERROR,
      };
    }

    const { hash, blockNumber } = transaction;

    const contract = getBridgeContract(provider);

    const events = await contract.getPastEvents(BRIDGE_DEPOSITED_EVENT_NAME, {
      fromBlock: blockNumber,
      toBlock: blockNumber,
    });

    const event = events.find(
      event => event.transactionHash.toLowerCase() === hash.toLowerCase(),
    );

    if (!event) {
      return {
        error: BRIDGE_WRONG_EVENT_ERROR,
      };
    }

    const { destinationChain, fromToken, amount, sender, receiver } =
      event.returnValues as IBridgeDepositTxReturnValues;

    const tokenContract = provider.createContract(IERC20, fromToken);

    const tokenSymbol = await tokenContract.methods.symbol().call();

    const token = Object.keys(OInceptionToken).find(
      key => key.toLowerCase() === tokenSymbol.toLowerCase(),
    ) as TInceptionToken;
    return {
      destinationChain: +destinationChain,
      token,
      amount: convertFromWei(amount),
      sender,
      receiver,
    };
  } catch {
    return {
      error: BRIDGE_NOT_FOUND_ERROR,
    };
  }
};
