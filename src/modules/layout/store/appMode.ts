import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/es/storage';

import { getNativeToken } from 'modules/api';
import {
  OTokenCategory,
  OTokenProtocol,
  TTokenCategory,
  TTokenProtocol,
} from 'modules/common/types';
import { getTokensInfo } from 'modules/common/utils/getTokenInfo';
import {
  isInceptionTokenValid,
  isNativeTokenValid,
} from 'modules/common/utils/isTokenValid';

export interface IAppModeSlice {
  isAdvanced: boolean;
  tokenCategory: TTokenCategory;
  protocol: TTokenProtocol;
}

const getInitialState = () => {
  const searchParams = new URLSearchParams(window.location.search);
  const tokenParam = searchParams.get('token');

  const tokensInfo = getTokensInfo();

  if (isNativeTokenValid(tokenParam)) {
    const tokenInfo = tokensInfo[tokenParam];

    return {
      tokenCategory: tokenInfo.category,
      protocol: tokenInfo.protocols[0],
    };
  }

  if (isInceptionTokenValid(tokenParam)) {
    const nativeToken = getNativeToken(tokenParam);
    const tokenInfo = tokensInfo[nativeToken];

    return {
      tokenCategory: tokenInfo.category,
      protocol: tokenInfo.protocols[0],
    };
  }

  return {};
};

const initialState: IAppModeSlice = {
  isAdvanced: true,
  tokenCategory: OTokenCategory.eth,
  protocol: OTokenProtocol.eigenlayer,
  ...getInitialState(),
};

const sliceName = 'appMode';

export const appModeSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    setIsAdvanced: (state, action: PayloadAction<boolean>) => ({
      ...state,
      isAdvanced: action.payload,
    }),
    setTokenCategory: (state, action: PayloadAction<TTokenCategory>) => ({
      ...state,
      tokenCategory: action.payload,
    }),
    setProtocol: (state, action: PayloadAction<TTokenProtocol>) => ({
      ...state,
      protocol: action.payload,
    }),
    reset: state => ({
      ...state,
      tokenCategory: initialState.tokenCategory,
      protocol: initialState.protocol,
    }),
  },
});

export const appModeReducer = persistReducer(
  {
    key: appModeSlice.name,
    storage,
    whitelist: ['isAdvanced'],
  },
  appModeSlice.reducer,
);

const selectSelf = (state: { [sliceName]: IAppModeSlice }): IAppModeSlice =>
  state[sliceName];

export const selectAppMode = createSelector(selectSelf, state => state);

export const { setIsAdvanced, setTokenCategory, setProtocol, reset } =
  appModeSlice.actions;
