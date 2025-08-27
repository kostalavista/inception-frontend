import { useMemo } from 'react';

import {
  OExtraTokenToRestake,
  OTokenToRestake,
  TExtraTokenToRestake,
  TTokenToRestake,
} from 'modules/api';
import { Locale, useTranslation } from 'modules/i18n';

export const translation = {
  [Locale.en]: {
    lido: 'Lido',
    rocketPool: 'Rocket Pool',
    ankr: 'Ankr',
    coinbase: 'Coinbase',
    binance: 'Binance',
    originProtocol: 'Origin Protocol',
    stakeWise: 'Stake Wise',
    swell: 'Swell',
    stader: 'StaDer',
    frax: 'Frax',
    mantle: 'Mantle',
    liquidCollective: 'Liquid Collective',
    eth: 'Ethereum',
    maker: 'MakerDAO',
    davos: 'Davos.xyz',
    circle: 'Circle',
    tether: 'Tether',
    intereum: 'Intereum',
    eigen: 'EigenLayer',
    threshold: 'Threshold',
    lista: 'Lista',
  },
};

export function useTokenProjects(): Record<
  TTokenToRestake | TExtraTokenToRestake,
  string
> {
  const { keys, t } = useTranslation(translation);

  return useMemo(
    () => ({
      [OTokenToRestake.stETH]: t(keys.lido),
      [OTokenToRestake.rETH]: t(keys.rocketPool),
      [OTokenToRestake.ankrETH]: t(keys.ankr),
      [OTokenToRestake.cbETH]: t(keys.coinbase),
      [OTokenToRestake.wBETH]: t(keys.binance),
      [OTokenToRestake.oETH]: t(keys.originProtocol),
      [OTokenToRestake.osETH]: t(keys.stakeWise),
      [OTokenToRestake.swETH]: t(keys.swell),
      [OTokenToRestake.ETHx]: t(keys.stader),
      [OTokenToRestake.sfrxETH]: t(keys.frax),
      [OTokenToRestake.mETH]: t(keys.mantle),
      [OTokenToRestake.lsETH]: t(keys.liquidCollective),
      [OTokenToRestake.ETH]: t(keys.eth),
      [OTokenToRestake.EIGEN]: t(keys.eigen),
      [OTokenToRestake.tBTC]: t(keys.threshold),
      [OTokenToRestake.slisBNB]: t(keys.lista),
      [OTokenToRestake.sFRAX]: t(keys.frax),
      [OTokenToRestake.wstETH]: t(keys.lido),
      [OExtraTokenToRestake.DAI]: t(keys.maker),
      [OExtraTokenToRestake.USDC]: t(keys.circle),
      [OExtraTokenToRestake.USDT]: t(keys.tether),
      [OExtraTokenToRestake.wETH]: t(keys.intereum),
      [OExtraTokenToRestake.woETH]: t(keys.originProtocol),
    }),
    [keys, t],
  );
}
