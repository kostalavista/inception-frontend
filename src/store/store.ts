import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { persistStore } from 'redux-persist';

import { listenerMiddleware } from 'modules/auth';
import { bridgeSlice } from 'modules/bridge';
import { portfolioFiltersSlice } from 'modules/dashboard/screens/Portfolio';
import { defiFiltersSlice } from 'modules/defi';
import { dialogSlice } from 'modules/dialogs';
import { appModeReducer, appModeSlice } from 'modules/layout/store/appMode';
import { referralFiltersSlice } from 'modules/referral/screens/MyReferrals';
import { restackingFiltersSlice } from 'modules/restaking/store/restakingFilters';

import { i18nReducer } from '../modules/i18n';
import { restakeSlice } from '../modules/restaking/store/restake';
import { web3Api } from './web3Api';

const rootReducer = combineReducers({
  [web3Api.reducerPath]: web3Api.reducer,
  i18n: i18nReducer,
  [dialogSlice.name]: dialogSlice.reducer,
  [restakeSlice.name]: restakeSlice.reducer,
  [restackingFiltersSlice.name]: restackingFiltersSlice.reducer,
  [portfolioFiltersSlice.name]: portfolioFiltersSlice.reducer,
  [defiFiltersSlice.name]: defiFiltersSlice.reducer,
  [referralFiltersSlice.name]: referralFiltersSlice.reducer,
  [bridgeSlice.name]: bridgeSlice.reducer,
  [appModeSlice.name]: appModeReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      // TODO: fix serializable error
      // https://redux-toolkit.js.org/usage/usage-guide#working-with-non-serializable-data
      serializableCheck: false,
    })
      .concat(listenerMiddleware.middleware)
      .concat(web3Api.middleware),
});

export const persistor = persistStore(store);

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
