import { TWriteProvider } from '../types';
import { getReadProvider } from '../utils/getReadProvider';
import { getGenesisPoolContract } from './contract';

export interface IGetIsAbleToClaimData {
  isAble: boolean;
  pendingCount?: number;
  claimsCount?: number;
}

export async function getGenesisIsAbleToClaim(
  provider: TWriteProvider,
): Promise<IGetIsAbleToClaimData> {
  const { currentAccount } = provider;

  const readProvider = await getReadProvider();
  const contract = getGenesisPoolContract(readProvider);

  const hasClaimable = await contract.methods
    .hasClaimable(currentAccount)
    .call();

  const ustakes = await contract.methods.getUnstakesOf(currentAccount).call();

  return {
    isAble: hasClaimable,
    pendingCount: ustakes.length,
  };
}
