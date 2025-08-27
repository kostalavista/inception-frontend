import { useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { useSelector } from 'react-redux';

import { getNativeToken } from 'modules/api';
import { TBridgeFormValues } from 'modules/bridge/types';
import { getTokensInfo } from 'modules/common/utils/getTokenInfo';
import { selectAppMode } from 'modules/layout/store/appMode';

import { useBridgeTokens } from '../../../hooks/useBridgeTokens';

const tokensInfo = getTokensInfo();

export function useBridgeAppModeWatcher(
  form: UseFormReturn<TBridgeFormValues>,
): void {
  const appMode = useSelector(selectAppMode);
  const [firstAvailableToken] = useBridgeTokens();

  const { watch, setValue } = form;

  const [token] = watch(['token']);

  const nativeToken = getNativeToken(token);

  const tokenInfo = tokensInfo[nativeToken];

  useEffect(() => {
    if (
      appMode.isAdvanced ||
      (tokenInfo.category === appMode.tokenCategory &&
        tokenInfo.protocols.includes(appMode.protocol)) ||
      !firstAvailableToken
    ) {
      return;
    }

    setValue('token', firstAvailableToken);
  }, [appMode, firstAvailableToken, token, tokenInfo, setValue]);
}
