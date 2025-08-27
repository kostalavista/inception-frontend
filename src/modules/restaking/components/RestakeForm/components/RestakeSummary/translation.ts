import { Locale } from 'modules/i18n';

export const translation = {
  [Locale.en]: {
    exchangeRate: 'Exchange rate',
    ratio: '1 {token} ≈ {amount} {inceptionToken}',
    minReceive: 'Minimum receive',
    totalReceive: 'Total receive',
    txFee: 'Tx fee',
    txFeeTooltip: 'The InceptionLRT app charges no commissions for staking.',
    free: 'FREE',
    smartRouting: 'Smart routing',
    networkCost: 'Network costs (est.)',
    networkCostTooltip:
      'The fee paid to the network to process your transaction. This must be paid in the native token of the chain.',
  },
};
