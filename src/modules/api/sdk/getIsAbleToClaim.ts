import { getVaultContract } from './contract';
import { getGenesisIsAbleToClaim } from './genesis/getGenesisIsAbleToClaim';
import {
  OInceptionToken,
  OTokenToRestake,
  TInceptionToken,
  TTokenToRestake,
  TWriteProvider,
} from './types';
import { getReadProvider } from './utils/getReadProvider';

export interface IGetIsAbleToClaimData {
  isAble: boolean;
  pendingCount?: number;
  claimsCount?: number;
}

/**
 * @return returns `true` if the user can claim his unstakes.
 */
export const getIsAbleToClaim = async (
  provider: TWriteProvider,
  token: TTokenToRestake | TInceptionToken,
): Promise<IGetIsAbleToClaimData> => {
  if (token === OTokenToRestake.ETH || token === OInceptionToken.inETH) {
    return getGenesisIsAbleToClaim(provider);
  }

  const readProvider = await getReadProvider();
  const vaultContract = getVaultContract(readProvider, token);

  const isAbleToRedeem = await vaultContract.methods
    .isAbleToRedeem(provider.currentAccount)
    .call();

  return {
    isAble: isAbleToRedeem[0],
    claimsCount: isAbleToRedeem[1].length,
  };
};
