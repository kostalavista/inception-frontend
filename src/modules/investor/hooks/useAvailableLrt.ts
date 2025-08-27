import { useMemo } from 'react';

import { OInceptionToken, TInceptionToken } from 'modules/api';
import { availableTokens } from 'modules/common/featureConfig';

export function useAvailableLrt(): TInceptionToken[] {
  return useMemo(() => {
    const available = {
      [OInceptionToken.inETH]: availableTokens.ETH,
      [OInceptionToken.instETH]: availableTokens.stETH,
      [OInceptionToken.inrETH]: availableTokens.rETH,
      [OInceptionToken.inankrETH]: availableTokens.ankrETH,
      [OInceptionToken.incbETH]: availableTokens.cbETH,
      [OInceptionToken.inwbETH]: availableTokens.wBETH,
      [OInceptionToken.inoETH]: availableTokens.oETH,
      [OInceptionToken.inosETH]: availableTokens.osETH,
      [OInceptionToken.inswETH]: availableTokens.swETH,
      [OInceptionToken.inETHx]: availableTokens.ETHx,
      [OInceptionToken.insfrxETH]: availableTokens.sfrxETH,
      [OInceptionToken.inmETH]: availableTokens.mETH,
      [OInceptionToken.inlsETH]: availableTokens.lsETH,
      [OInceptionToken.inEIGEN]: availableTokens.EIGEN,
      [OInceptionToken.intBTC]: availableTokens.tBTC,
      [OInceptionToken.inslisBNB]: availableTokens.slisBNB,
      [OInceptionToken.insFRAX]: availableTokens.sFRAX,
      [OInceptionToken.inwstETHs]: availableTokens.wstETH,
    };

    return Object.keys(available).filter(
      token => available[token as TInceptionToken],
    ) as TInceptionToken[];
  }, []);
}
