import BigNumber from 'bignumber.js';

import { getAnkrEthRatio } from 'modules/api/sdk/getAnkrEthRatio';
import { getCbEthRatio } from 'modules/api/sdk/getCbEthRatio';
import { getETHxTokenRatio } from 'modules/api/sdk/getETHxTokenRatio';
import { getInceptionTokenRatio } from 'modules/api/sdk/getInceptionTokenRatio';
import { getLsEthRatio } from 'modules/api/sdk/getLsEthRatio';
import { getMEthRatio } from 'modules/api/sdk/getMEthRatio';
import { getOsEthTokenRatio } from 'modules/api/sdk/getOsEthTokenRatio';
import { getREthTokenRatio } from 'modules/api/sdk/getREthTokenRatio';
import { getSfrxEthRatio } from 'modules/api/sdk/getSfrxEthRatio';
import { getSwEthTokenRatio } from 'modules/api/sdk/getSwEthTokenRatio';
import { getWBEthRatio } from 'modules/api/sdk/getWBEthRatio';
import {
  OInceptionToken,
  OTokenToRestake,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api/sdk/types';
import { IS_PROD, ONE } from 'modules/common/const';

import { getGenETHTokenRatio } from './genesis/getGenETHTokenRatio';
import { getSFraxTokenRatio } from './getSFraxTokenRatio';
import { getSlisBNBTokenRatio } from './getSlisBNBTokenRatio';
import { getTBtcTokenRatio } from './getTBtcTokenRatio';
import { getWStEthRatio } from './getWStEthRatio';

/** Ratio of stETH to ETH is always equal to 1 */
const ST_ETH_RATIO = ONE;

/** Ratio of oETH to ETH is always equal to 1 */
const O_ETH_RATIO = ONE;

export type IGetTokensRatioResult = Record<
  TInceptionToken | TTokenToRestake,
  BigNumber
>;

export function getTokensRatio(): Promise<IGetTokensRatioResult> {
  return IS_PROD ? getTokensRatioMainnet() : getTokensRatioTestnet();
}

async function getTokensRatioTestnet(): Promise<IGetTokensRatioResult> {
  const [rETHRatio, instETHRatio, inrETHRatio, inwstETHs, inETHRatio] =
    await Promise.all([
      getREthTokenRatio(),
      getInceptionTokenRatio(OInceptionToken.instETH),
      getInceptionTokenRatio(OInceptionToken.inrETH),
      getGenETHTokenRatio(),
      getInceptionTokenRatio(OInceptionToken.inwstETHs),
    ]);

  return {
    [OTokenToRestake.rETH]: ONE.dividedBy(rETHRatio),
    [OTokenToRestake.stETH]: ST_ETH_RATIO,
    [OTokenToRestake.ankrETH]: ONE,
    [OTokenToRestake.cbETH]: ONE,
    [OTokenToRestake.wBETH]: ONE,
    [OTokenToRestake.oETH]: O_ETH_RATIO,
    [OTokenToRestake.osETH]: ONE,
    [OTokenToRestake.swETH]: ONE,
    [OTokenToRestake.ETHx]: ONE,
    [OTokenToRestake.sfrxETH]: ONE,
    [OTokenToRestake.mETH]: ONE,
    [OTokenToRestake.lsETH]: ONE,
    [OTokenToRestake.ETH]: ONE,
    [OTokenToRestake.EIGEN]: ONE,
    [OTokenToRestake.tBTC]: ONE,
    [OTokenToRestake.slisBNB]: ONE,
    [OTokenToRestake.sFRAX]: ONE,
    [OTokenToRestake.wstETH]: ONE,

    [OInceptionToken.instETH]: instETHRatio,
    [OInceptionToken.inrETH]: inrETHRatio,
    [OInceptionToken.inankrETH]: ONE,
    [OInceptionToken.incbETH]: ONE,
    [OInceptionToken.inwbETH]: ONE,
    [OInceptionToken.inoETH]: ONE,
    [OInceptionToken.inosETH]: ONE,
    [OInceptionToken.inswETH]: ONE,
    [OInceptionToken.inETHx]: ONE,
    [OInceptionToken.insfrxETH]: ONE,
    [OInceptionToken.inmETH]: ONE,
    [OInceptionToken.inlsETH]: ONE,
    [OInceptionToken.inETH]: inETHRatio,
    [OInceptionToken.inEIGEN]: ONE,
    [OInceptionToken.intBTC]: ONE,
    [OInceptionToken.inslisBNB]: ONE,
    [OInceptionToken.insFRAX]: ONE,
    [OInceptionToken.inwstETHs]: inwstETHs,
  };
}

async function getTokensRatioMainnet(): Promise<IGetTokensRatioResult> {
  const [
    rETHRatio,
    ankrETHRatio,
    cbETHRatio,
    wBETHRatio,
    osETHRatio,
    swETHRatio,
    ETHxRatio,
    sfrxETHRatio,
    mETHRatio,
    lsETHRatio,
    slisBNBRatio,
    sFRAXRatio,
    tBTCRatio,
    wstETHsRatio,
    instETHRatio,
    inrETHRatio,
    inankrETHRatio,
    incbETHRatio,
    inwbETHRatio,
    inoETHRatio,
    inosETHRatio,
    inswETHRatio,
    inETHxRatio,
    insfrxETHRatio,
    inmETHRatio,
    inlsETHRatio,
    inEIGENRatio,
    intBTCRatio,
    inslisBNBRatio,
    insFRAXRatio,
    inwstETHsRatio,
    inETHRatio,
  ] = await Promise.all([
    getREthTokenRatio(),
    getAnkrEthRatio(),
    getCbEthRatio(),
    getWBEthRatio(),
    getOsEthTokenRatio(),
    getSwEthTokenRatio(),
    getETHxTokenRatio(),
    getSfrxEthRatio(),
    getMEthRatio(),
    getLsEthRatio(),
    getSlisBNBTokenRatio(),
    getSFraxTokenRatio(),
    getTBtcTokenRatio(),
    getWStEthRatio(),
    getInceptionTokenRatio(OInceptionToken.instETH),
    getInceptionTokenRatio(OInceptionToken.inrETH),
    getInceptionTokenRatio(OInceptionToken.inankrETH),
    getInceptionTokenRatio(OInceptionToken.incbETH),
    getInceptionTokenRatio(OInceptionToken.inwbETH),
    getInceptionTokenRatio(OInceptionToken.inoETH),
    getInceptionTokenRatio(OInceptionToken.inosETH),
    getInceptionTokenRatio(OInceptionToken.inswETH),
    getInceptionTokenRatio(OInceptionToken.inETHx),
    getInceptionTokenRatio(OInceptionToken.insfrxETH),
    getInceptionTokenRatio(OInceptionToken.inmETH),
    getInceptionTokenRatio(OInceptionToken.inlsETH),
    getInceptionTokenRatio(OInceptionToken.inEIGEN),
    getInceptionTokenRatio(OInceptionToken.intBTC),
    getInceptionTokenRatio(OInceptionToken.inslisBNB),
    getInceptionTokenRatio(OInceptionToken.insFRAX),
    getInceptionTokenRatio(OInceptionToken.inwstETHs),
    getGenETHTokenRatio(),
  ]);

  return {
    [OTokenToRestake.rETH]: ONE.dividedBy(rETHRatio),
    [OTokenToRestake.stETH]: ST_ETH_RATIO,
    [OTokenToRestake.ankrETH]: ankrETHRatio,
    [OTokenToRestake.cbETH]: ONE.dividedBy(cbETHRatio),
    [OTokenToRestake.wBETH]: ONE.dividedBy(wBETHRatio),
    [OTokenToRestake.oETH]: O_ETH_RATIO,
    [OTokenToRestake.osETH]: ONE.dividedBy(osETHRatio),
    [OTokenToRestake.swETH]: ONE.dividedBy(swETHRatio),
    [OTokenToRestake.ETHx]: ONE.dividedBy(ETHxRatio),
    [OTokenToRestake.sfrxETH]: ONE.dividedBy(sfrxETHRatio),
    [OTokenToRestake.mETH]: ONE.dividedBy(mETHRatio),
    [OTokenToRestake.lsETH]: ONE.dividedBy(lsETHRatio),
    [OTokenToRestake.ETH]: ONE,
    [OTokenToRestake.EIGEN]: ONE,
    [OTokenToRestake.tBTC]: ONE.dividedBy(tBTCRatio),
    [OTokenToRestake.slisBNB]: slisBNBRatio,
    [OTokenToRestake.sFRAX]: ONE.dividedBy(sFRAXRatio),
    [OTokenToRestake.wstETH]: ONE.dividedBy(wstETHsRatio),

    [OInceptionToken.instETH]: instETHRatio,
    [OInceptionToken.inrETH]: inrETHRatio,
    [OInceptionToken.inankrETH]: inankrETHRatio,
    [OInceptionToken.incbETH]: incbETHRatio,
    [OInceptionToken.inwbETH]: inwbETHRatio,
    [OInceptionToken.inoETH]: inoETHRatio,
    [OInceptionToken.inosETH]: inosETHRatio,
    [OInceptionToken.inswETH]: inswETHRatio,
    [OInceptionToken.inETHx]: inETHxRatio,
    [OInceptionToken.insfrxETH]: insfrxETHRatio,
    [OInceptionToken.inmETH]: inmETHRatio,
    [OInceptionToken.inlsETH]: inlsETHRatio,
    [OInceptionToken.inETH]: inETHRatio,
    [OInceptionToken.inEIGEN]: inEIGENRatio,
    [OInceptionToken.intBTC]: intBTCRatio,
    [OInceptionToken.inslisBNB]: inslisBNBRatio,
    [OInceptionToken.insFRAX]: insFRAXRatio,
    [OInceptionToken.inwstETHs]: inwstETHsRatio,
  };
}
