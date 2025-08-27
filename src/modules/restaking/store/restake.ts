import { EEthereumNetworkId } from '@ankr.com/provider';
import {
  createSelector,
  createSlice,
  Draft,
  PayloadAction,
} from '@reduxjs/toolkit';

import {
  getTokenAddress,
  OInceptionToken,
  OTokenToRestake,
  TExtraTokenToRestake,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api';
import { ETH_NETWORK_BY_ENV } from 'modules/common/const';
import { RootState } from 'store';

export interface IRestakeSlice {
  amount: string;
  token: TTokenToRestake | TExtraTokenToRestake;
  tokenAddress: string;
  inceptionToken: TInceptionToken;
  fromChainId: EEthereumNetworkId;
  toChainId: EEthereumNetworkId;
  slippage: string;
  isMinAmountReached: boolean;
}

const initialState: IRestakeSlice = {
  amount: '',
  token: OTokenToRestake.stETH,
  tokenAddress: getTokenAddress(ETH_NETWORK_BY_ENV, OTokenToRestake.stETH),
  inceptionToken: OInceptionToken.instETH,
  fromChainId: ETH_NETWORK_BY_ENV,
  toChainId: ETH_NETWORK_BY_ENV,
  slippage: '',
  isMinAmountReached: false,
};

export const restakeSlice = createSlice({
  name: 'restake',
  initialState,
  reducers: {
    setRestake: (
      _: Draft<IRestakeSlice>,
      action: PayloadAction<IRestakeSlice>,
    ) => ({ ...action.payload }),
    resetRestake: () => ({ ...initialState }),
  },
});

const selectRestakeState = (state: RootState) => state.restake;
export const selectRestake = createSelector(selectRestakeState, state => state);

export const {
  reducer: restakeReducer,
  actions: { setRestake, resetRestake },
} = restakeSlice;
