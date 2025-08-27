import { OTokenToRestake, TTokenToRestake } from 'modules/api';

export function getLstExternalLink(token: TTokenToRestake): string {
  return {
    [OTokenToRestake.stETH]:
      'https://stake.lido.fi/?pk_vid=119f481f70510d1017067075883d1eca',
    [OTokenToRestake.rETH]: 'https://stake.rocketpool.net/',
    [OTokenToRestake.ankrETH]: 'https://www.ankr.com/staking/stake/ethereum/',
    [OTokenToRestake.cbETH]:
      'https://www.coinbase.com/ru/price/coinbase-wrapped-staked-eth',
    [OTokenToRestake.wBETH]: 'https://www.binance.com/en-AE/ethereum-staking',
    [OTokenToRestake.oETH]: 'https://app.oeth.com/',
    [OTokenToRestake.osETH]: 'https://app.stakewise.io/',
    [OTokenToRestake.swETH]: 'https://app.swellnetwork.io/stake',
    [OTokenToRestake.ETHx]: 'https://www.staderlabs.com/eth/stake/',
    [OTokenToRestake.sfrxETH]: 'https://app.frax.finance/frxeth/mint',
    [OTokenToRestake.mETH]: 'https://meth.mantle.xyz/stake',
    [OTokenToRestake.lsETH]: 'https://liquidcollective.io/',
    [OTokenToRestake.ETH]: '',
    [OTokenToRestake.EIGEN]: 'https://app.eigenlayer.xyz/',
    [OTokenToRestake.tBTC]: 'https://dashboard.threshold.network/tBTC/mint',
    [OTokenToRestake.slisBNB]: 'https://lista.org/liquid-staking/BNB',
    [OTokenToRestake.sFRAX]: 'https://app.frax.finance/sfrax/stake',
    [OTokenToRestake.wstETH]: 'https://stake.lido.fi',
  }[token];
}
