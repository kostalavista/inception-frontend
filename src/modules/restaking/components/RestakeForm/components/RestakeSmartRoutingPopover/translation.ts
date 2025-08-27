import { Locale } from 'modules/i18n';

export const translation = {
  [Locale.en]: {
    txSettings: 'Transaction settings',
    smartRouting: 'Smart routing',
    smartRoutingTooltip:
      'Use the best paths to optimize fees and returns for cross-asset restaking',
    slippage: 'Slippage tolerance',
    splippageTooltip:
      'Your slippage is MEV protected: all orders are submitted with tight spreads 0.1% on-chain.\n\nThe slippage set enables a resubmittion of your order in case of unfavourable price movements.\n\nOnly executed swaps incur fees.',
    auto: 'Auto',
    provider: 'Routing provider',
    providerText:
      'Your token selection involves zapping with an external provider',
    poweredBy: 'Powered by',
  },
};
