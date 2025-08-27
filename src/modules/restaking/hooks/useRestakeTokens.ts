import { useMemo } from 'react';
import { useSelector } from 'react-redux';

import {
  getNativeToken,
  OExtraTokenToRestake,
  TExtraTokenToRestake,
  TTokenToRestake,
} from 'modules/api';
import { availableTokens } from 'modules/common/featureConfig';
import { getTokensInfo } from 'modules/common/utils/getTokenInfo';
import { useAvailableLrt } from 'modules/investor';
import { selectAppMode } from 'modules/layout/store/appMode';

import { LST_ORDER } from '../const';

const stableCoins = Object.values(OExtraTokenToRestake).filter(
  token => availableTokens[token],
);

const tokensInfo = getTokensInfo();

export function useRestakeTokens(): (TTokenToRestake | TExtraTokenToRestake)[] {
  const appMode = useSelector(selectAppMode);
  const lrtTokens = useAvailableLrt();
  const tokensToRestake = useMemo(
    () => lrtTokens.map(token => getNativeToken(token)),
    [lrtTokens],
  );

  return useMemo(() => {
    let list: (TTokenToRestake | TExtraTokenToRestake)[] = [];

    if (appMode.isAdvanced) {
      list = [...tokensToRestake, ...stableCoins];
    } else {
      list = tokensToRestake.filter(
        token =>
          tokensInfo[token].category === appMode.tokenCategory &&
          tokensInfo[token].protocols.includes(appMode.protocol),
      );
    }

    return list.sort((a, b) => LST_ORDER.indexOf(a) - LST_ORDER.indexOf(b));
  }, [appMode, tokensToRestake]);
}
