import { useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { useSelector } from 'react-redux';

import {
  getInceptionToken,
  getTokenAddress,
  OInceptionToken,
} from 'modules/api';
import { getTokensInfo } from 'modules/common/utils/getTokenInfo';
import { isNativeTokenValid } from 'modules/common/utils/isTokenValid';
import { selectAppMode } from 'modules/layout/store/appMode';
import { useRestakeTokens } from 'modules/restaking/hooks/useRestakeTokens';

import { RestakeFormValues } from '../types';

const tokensInfo = getTokensInfo();

export function useRestakeAppModeWatcher(
  form: UseFormReturn<RestakeFormValues>,
): void {
  const appMode = useSelector(selectAppMode);
  const [firstAvailableToken] = useRestakeTokens();

  const { setValue, watch } = form;

  const [token, fromChainId] = watch(['token', 'fromChainId']);

  const tokenInfo = isNativeTokenValid(token) ? tokensInfo[token] : null;

  const tokenAddress = getTokenAddress(fromChainId, firstAvailableToken);

  const inceptionToken = isNativeTokenValid(firstAvailableToken)
    ? getInceptionToken(firstAvailableToken)
    : OInceptionToken.inETH;

  useEffect(() => {
    if (
      appMode.isAdvanced ||
      (tokenInfo &&
        tokenInfo.category === appMode.tokenCategory &&
        tokenInfo.protocols.includes(appMode.protocol)) ||
      !firstAvailableToken
    ) {
      return;
    }

    setValue('token', firstAvailableToken);
    setValue('tokenAddress', tokenAddress);
    setValue('inceptionToken', inceptionToken);
  }, [
    appMode,
    firstAvailableToken,
    tokenAddress,
    inceptionToken,
    tokenInfo,
    setValue,
  ]);
}
