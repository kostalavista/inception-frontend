/* eslint-disable prefer-destructuring */
import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';

import { getVaultContract } from './contract';
import { getGenesisPendingWithdrawal } from './genesis/getGenesisPendingWithdrawal';
import { OTokenToRestake, TTokenToRestake } from './types';
import { convertFromWei } from './utils/convertFromWei';
import { getReadProvider } from './utils/getReadProvider';
import { getInceptionToken } from './utils/getTokenPair';

export type IPendingWithdrawal = Record<TTokenToRestake, BigNumber>;

/**
 * @param {string} userAddress - user address.
 * @param {TTokenToRestake} token - liquid token to restake.
 * @returns {Promise<BigNumber>} amount of pending withdrawal converted from wei.
 */
export async function getPendingWithdrawal(
  userAddress: string,
  token: TTokenToRestake,
  chainId: EEthereumNetworkId,
): Promise<BigNumber> {
  const inceptionToken = getInceptionToken(token);
  const isHomechain = isTokenHomechain(chainId, inceptionToken);

  if (isHomechain && token === OTokenToRestake.ETH) {
    return getGenesisPendingWithdrawal(userAddress);
  }

  const readProvider = await getReadProvider(chainId);
  const contract = getVaultContract(readProvider, token);
  const result = await contract.methods
    .getPendingWithdrawalOf(userAddress)
    .call();

  return convertFromWei(result);
}
