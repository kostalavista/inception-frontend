import { TransactionReceipt } from 'web3-core';

export type TEnv = 'dev' | 'stage' | 'prod';

export type IGetTxReceipt = Pick<
  TransactionReceipt,
  'status' | 'transactionHash'
>;

export interface ITxReceiptPayload {
  key: string;
  data?: IGetTxReceipt;
  error?: Error;
}

/**
 * Transaction object for given contract method.
 *
 * For more information see:
 * https://web3js.readthedocs.io/en/v1.10.0/web3-eth-contract.html#id30
 */
export interface IWeb3ContractTransaction<TArgs = unknown[]> {
  /** The arguments passed to the method before. They can be changed. */
  arguments: TArgs;
  /**
   * Encodes the ABI for this method. This can be send using a transaction,
   * call the method or passing into another smart contracts method as argument.
   */
  encodeABI: () => string;
  /**
   * Will estimate the gas used when the method would be executed on chain.
   * @note You must specify a `from` address otherwise you may experience odd behavior.
   */
  estimateGas: (options: { from: string }) => Promise<number>;
  /**
   * Will call the “constant” method and execute its smart contract method in the EVM
   * without sending a transaction (Can’t alter the smart contract state).
   */
  call: <T = unknown>() => Promise<T>;
  /** See the [docs](https://web3js.readthedocs.io/en/v1.10.0/web3-eth-contract.html#id30). */
  createAccessList: () => unknown;
}

export const OTokenType = {
  native: 'native',
  isolated: 'isolated',
};

export type TTokenType = (typeof OTokenType)[keyof typeof OTokenType];

export const OTokenProtocol = {
  eigenlayer: 'eigenlayer',
  symbiotic: 'symbiotic',
};

export type TTokenProtocol =
  (typeof OTokenProtocol)[keyof typeof OTokenProtocol];

export const OTokenCategory = {
  eth: 'eth',
  btc: 'btc',
  altcoin: 'altcoin',
  stablecoin: 'stablecoin',
};

export type TTokenCategory =
  (typeof OTokenCategory)[keyof typeof OTokenCategory];
