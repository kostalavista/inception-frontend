import { Locale } from 'modules/i18n';

export const translation = {
  [Locale.en]: {
    title: 'Finish Bridge',
    text: 'To complete the bridging process, please connect to the network in which you initiated the transaction and enter the Sending TxID',
    finish: 'Finish',
    network: 'Network',
    selectNetwork: 'Select Network',
    notFound:
      'No transactions found. Please make sure you are connected to the correct network ',
    invalid:
      'This is not a deposit transaction. Please enter deposit transaction hash',
    amount: 'Amount',
    networks: 'Networks',
    notification:
      'The claim of the LRT will be made to the address you specified as the destination address during the bridging. The initiation of the claim can be done using any connected wallet.',
  },
};
