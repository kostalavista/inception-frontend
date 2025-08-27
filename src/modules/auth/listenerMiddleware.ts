import { isEventProvider, ProviderEvents } from '@ankr.com/provider';
import { createListenerMiddleware } from '@reduxjs/toolkit';
import { numberToHex } from 'web3-utils';

import { ProviderManagerSingleton } from 'modules/api';
import { RootState } from 'store';

import { connect, selectConnect } from './actions/connect';
import { disconnect } from './actions/disconnect';
import { switchNetwork } from './actions/switchNetwork';
import { CONNECTION_CACHE_KEY } from './const';

export const listenerMiddleware = createListenerMiddleware();
listenerMiddleware.startListening({
  predicate: action => {
    return !!connect?.matchFulfilled(action);
  },

  effect: async (_action, api) => {
    api.cancelActiveListeners();

    const state = api.getState() as RootState;
    const { data: connectionData } = selectConnect(state);

    if (!connectionData?.isActive) return;

    const providerManager = ProviderManagerSingleton.getInstance();
    const ethWeb3KeyProvider = await providerManager.getETHWriteProvider();
    const web3 = ethWeb3KeyProvider.getWeb3();
    const eventProvider = web3?.currentProvider;

    if (!isEventProvider(eventProvider)) return;

    eventProvider.once(
      ProviderEvents.AccountsChanged,
      async (data: string[]) => {
        const currentAddress = data.length ? data[0] : undefined;

        // After clicking on the "lock" button in the MetaMask extension,
        // the event is triggered with an empty array. And in this case,
        // we need to disconnect the user.
        if (!currentAddress) {
          const disconnectThunk = disconnect.initiate(undefined, {
            fixedCacheKey: CONNECTION_CACHE_KEY,
          });

          const result = api.dispatch(disconnectThunk);
          result.reset();
        } else {
          const connectThunk = connect.initiate(undefined, {
            fixedCacheKey: CONNECTION_CACHE_KEY,
          });

          await api.dispatch(connectThunk);
        }
      },
    );

    eventProvider.once(ProviderEvents.ChainChanged, data => {
      const chainId = data.toString().startsWith('0x')
        ? data
        : numberToHex(data);

      const selectedChainId = Number.parseInt(chainId, 16);

      const switchNetworkThunk = switchNetwork.initiate(selectedChainId);

      const result = api.dispatch(switchNetworkThunk);
      result.reset();
    });
  },
});
