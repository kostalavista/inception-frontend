import { Locale } from 'modules/i18n';

export const translation = {
  [Locale.en]: {
    flashWithdraw: 'Flash Unstake',
    withdraw: 'Standard Unstake',
    instantly: 'Instantly',
    commission: 'Flash Unstake Fee: ',
    commissionValue: '{min} - {max}%',
    capacityPool: 'Pool Capacity: ',
    noCommission: 'No commission',
    standardTooltip:
      'Standard unstake is processed within a 15-day period. 0 fee applied.',
    upTo: 'Up to {days} days',
    flashTooltip:
      'Flash Unstake module is&nbsp;a&nbsp;liquidity buffer inside each LRT. The fee is&nbsp;dynamically adjusted from {min}% to&nbsp;{max}% depending on&nbsp;the pool capacity.',
  },
};
