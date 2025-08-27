/* eslint-disable @typescript-eslint/require-await */
import { AvailableWriteProviders } from '@ankr.com/provider';

import { ProviderManagerSingleton } from 'modules/api';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { web3Api } from 'store/web3Api';

import { removeStoredWalletId } from '../utils/storeWalletId';

export const {
  useDisconnectMutation,
  endpoints: { disconnect },
} = web3Api.injectEndpoints({
  endpoints: build => ({
    disconnect: build.mutation<null, void>({
      queryFn: queryFnNotifyWrapper<void, never, null>(async () => {
        const providerManager = ProviderManagerSingleton.getInstance();
        providerManager.disconnect(AvailableWriteProviders.ethCompatible);

        return { data: null };
      }),
      async onQueryStarted(_args, { queryFulfilled }) {
        await queryFulfilled;

        removeStoredWalletId();
      },
    }),
  }),
});
