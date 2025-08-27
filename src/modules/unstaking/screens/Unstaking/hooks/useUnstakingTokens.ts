import { useMemo } from 'react';
import { useSelector } from 'react-redux';

import { getNativeToken, TInceptionToken } from 'modules/api';
import { getTokensInfo } from 'modules/common/utils/getTokenInfo';
import { useAvailableLrt } from 'modules/investor';
import { selectAppMode } from 'modules/layout/store/appMode';

const tokensInfo = getTokensInfo();

export function useUnstakingTokens(): TInceptionToken[] {
  const appMode = useSelector(selectAppMode);
  const tokens = useAvailableLrt();

  return useMemo(() => {
    let list: TInceptionToken[] = [];

    if (appMode.isAdvanced) {
      list = [...tokens];
    } else {
      list = tokens.filter(token => {
        const nativeToken = getNativeToken(token);

        return (
          tokensInfo[nativeToken].category === appMode.tokenCategory &&
          tokensInfo[nativeToken].protocols.includes(appMode.protocol)
        );
      });
    }

    return list;
  }, [appMode, tokens]);
}
