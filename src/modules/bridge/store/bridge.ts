/* eslint no-param-reassign: ["error", { "props": false }] */
import { EEthereumNetworkId } from '@ankr.com/provider';
import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { TInceptionToken } from 'modules/api';
import { getTokenNetworks } from 'modules/common/utils/getTokenNetworks';
import { RootState } from 'store';

import { getBridgeTokens } from '../utils/getBridgeTokens';

const DEFAULT_TOKEN_INDEX = 0;

const tokens = getBridgeTokens();
const chains = getTokenNetworks(tokens[DEFAULT_TOKEN_INDEX]);

export interface IBridgeSlice {
  amount: string;
  token: TInceptionToken;
  fromChainId: EEthereumNetworkId;
  toChainId: EEthereumNetworkId;
  sender: string;
  receiver: string;
  depositTx?: string;
}

const initialState: IBridgeSlice = {
  amount: '',
  token: tokens[DEFAULT_TOKEN_INDEX],
  fromChainId: chains[0],
  sender: '',
  receiver: '',
  toChainId: chains[1],
};

export const bridgeSlice = createSlice({
  name: 'bridge',
  initialState,
  reducers: {
    setBridge: (state, action: PayloadAction<IBridgeSlice>) => {
      state.amount = action.payload.amount;
      state.token = action.payload.token;
      state.fromChainId = action.payload.fromChainId;
      state.toChainId = action.payload.toChainId;
      state.depositTx = action.payload.depositTx;
      state.sender = action.payload.sender;
      state.receiver = action.payload.receiver;
    },
    setToken: (state, action: PayloadAction<TInceptionToken>) => ({
      ...state,
      token: action.payload,
    }),
    setFromChainId: (state, action: PayloadAction<EEthereumNetworkId>) => ({
      ...state,
      fromChainId: action.payload,
    }),
    resetBridge: () => initialState,
  },
});

const selectBridgeState = (state: RootState) => state.bridge;
export const selectBridge = createSelector(selectBridgeState, state => state);

export const {
  reducer: restakeReducer,
  actions: { setBridge, resetBridge, setToken, setFromChainId },
} = bridgeSlice;
