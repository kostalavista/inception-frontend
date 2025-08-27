import { EEthereumNetworkId } from '@ankr.com/provider';

import { TInceptionToken, TWithdrawMethod } from 'modules/api';

export interface IUnstakingFormData {
  token: TInceptionToken;
  amount: string;
  method: TWithdrawMethod;
  fromChainId: EEthereumNetworkId;
}
