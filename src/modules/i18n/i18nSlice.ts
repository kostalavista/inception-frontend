import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/es/storage';

import { RootState } from 'store';

import { Locale } from './types';

export interface I18nSlice {
  locale: Locale;
}

const initialState: I18nSlice = {
  locale: Locale.en,
};

export const i18nSlice = createSlice({
  name: 'i18n',
  initialState,
  reducers: {
    setLocale: (state, action: PayloadAction<Locale>) => {
      // eslint-disable-next-line no-param-reassign
      state.locale = action.payload;
    },
  },
});

export const i18nReducer = persistReducer(
  {
    key: i18nSlice.name,
    storage,
  },
  i18nSlice.reducer,
);

const selectI18nState = (state: RootState) => state.i18n;

export const selectI18nLocale = createSelector(
  selectI18nState,
  state => state.locale,
);

export const { setLocale } = i18nSlice.actions;
