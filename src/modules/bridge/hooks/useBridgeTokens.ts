import { useMemo } from 'react';
import { useSelector } from 'react-redux';

import { getNativeToken, TInceptionToken } from 'modules/api';
import { getBridgeTokens } from 'modules/bridge/utils/getBridgeTokens';
import { getTokensInfo } from 'modules/common/utils/getTokenInfo';
import { selectAppMode } from 'modules/layout/store/appMode';

const tokens = getBridgeTokens();

const tokensInfo = getTokensInfo();

export function useBridgeTokens(): TInceptionToken[] {
  const appMode = useSelector(selectAppMode);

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
  }, [appMode]);
}
