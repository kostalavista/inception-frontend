import { useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { useSelector } from 'react-redux';

import { getNativeToken } from 'modules/api';
import { getTokensInfo } from 'modules/common/utils/getTokenInfo';
import { selectAppMode } from 'modules/layout/store/appMode';

import { IUnstakingFormData } from '../types';
import { useUnstakingTokens } from './useUnstakingTokens';

const tokensInfo = getTokensInfo();

export function useUnstakingAppModeWatcher(
  form: UseFormReturn<IUnstakingFormData>,
): void {
  const appMode = useSelector(selectAppMode);
  const [firstAvailableToken] = useUnstakingTokens();

  const { setValue, watch } = form;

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
  }, [appMode, firstAvailableToken, tokenInfo, setValue]);
}
