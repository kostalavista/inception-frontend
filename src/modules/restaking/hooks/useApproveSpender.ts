import {
  getTokenToRestakeByAddress,
  getVaultAddress,
  OTokenToRestake,
} from 'modules/api';
import { isNativeTokenValid } from 'modules/common/utils/isTokenValid';
import { useEnsoQuote } from 'modules/restaking/hooks/useEnsoQuote';

import { RestakeFormValues } from '../types';
import { useIsExternalProvider } from './useIsExternalProvider';

export function useApproveSpender(
  params: RestakeFormValues,
): string | null | undefined {
  const isExternalProvider = useIsExternalProvider(params);

  const token = getTokenToRestakeByAddress(params.tokenAddress);
  const isNativeToken = isNativeTokenValid(token);

  const { ensoQuote } = useEnsoQuote(params);

  if (isExternalProvider) {
    return ensoQuote?.approvalAddress;
  }

  if (isNativeToken && token !== OTokenToRestake.ETH) {
    return getVaultAddress(params.fromChainId, token);
  }

  return null;
}
