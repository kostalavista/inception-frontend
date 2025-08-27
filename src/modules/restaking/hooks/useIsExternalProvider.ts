import { useMemo } from 'react';

import {
  getInceptionToken,
  getTokenToRestakeByAddress,
  TInceptionToken,
} from 'modules/api';
import { isNativeTokenValid } from 'modules/common/utils/isTokenValid';

interface IUseIsExternalProviderArgs {
  tokenAddress: string;
  inceptionToken: TInceptionToken;
}

export function useIsExternalProvider({
  tokenAddress,
  inceptionToken,
}: IUseIsExternalProviderArgs): boolean {
  const tokenToRestake = getTokenToRestakeByAddress(tokenAddress);
  const isNativeToken = isNativeTokenValid(tokenToRestake);

  return useMemo(
    () =>
      !isNativeToken || inceptionToken !== getInceptionToken(tokenToRestake),
    [tokenToRestake, inceptionToken, isNativeToken],
  );
}
