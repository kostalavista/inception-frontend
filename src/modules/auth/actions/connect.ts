import { EWalletId } from '@ankr.com/provider';

import { ProviderManagerSingleton } from 'modules/api';
import { queryFnNotifyWrapper } from 'modules/common/utils/queryFnNotifyWrapper';
import { closeDialog, selectDialogState } from 'modules/dialogs';
import { RootState } from 'store';
import { WalletCacheTags, web3Api } from 'store/web3Api';

import { CONNECTION_CACHE_KEY, WALLET_CONNECT_DIALOG_ID } from '../const';
import { IConnect } from '../types';
import { storeWalletId } from '../utils/storeWalletId';

type ConnectArgs = string | undefined;

interface IConnectErrorCause {
  code?: unknown;
  message?: unknown;
}

const USER_REJECTED_ERROR_CODE = 4001;
const WC_REJECTED_MESSAGE = 'Connection request reset. Please try again.';

export const {
  useConnectMutation,
  endpoints: { connect },
} = web3Api.injectEndpoints({
  endpoints: build => ({
    connect: build.mutation<IConnect | null, ConnectArgs>({
      queryFn: queryFnNotifyWrapper<ConnectArgs, never, IConnect | null>(
        async walletKey => {
          try {
            const providerManager = ProviderManagerSingleton.getInstance();
            const provider = await providerManager.getETHWriteProvider(
              walletKey,
            );
            const { id: walletId, name: walletName } = provider.getWalletMeta();
            const isActive = provider.isConnected();

            const data = {
              address: provider.currentAccount,
              chainId: provider.currentChain,
              isActive,
              walletId,
              walletName,
            };

            return { data };
          } catch (e) {
            const cause = getErrorCause(e);

            if (
              cause?.code === USER_REJECTED_ERROR_CODE ||
              cause?.message === WC_REJECTED_MESSAGE
            ) {
              return { data: null };
            }

            throw e;
          }
        },
      ),
      async onQueryStarted(_arg, { queryFulfilled, dispatch, getState }) {
        return queryFulfilled.then(({ data }) => {
          if (!data) return;

          const { walletId } = data;
          storeWalletId(walletId as EWalletId);

          const state = getState() as RootState;
          const { currentModal } = selectDialogState(state);

          if (currentModal === WALLET_CONNECT_DIALOG_ID) {
            dispatch(closeDialog());
          }
        });
      },
      invalidatesTags: [WalletCacheTags.account],
    }),
  }),
});

export const selectConnect = connect.select({
  fixedCacheKey: CONNECTION_CACHE_KEY,
  requestId: undefined,
});

function getErrorCause(e: unknown) {
  if (!(e instanceof Error)) return null;

  if (!e.cause || typeof e.cause !== 'object') return null;

  const cause: IConnectErrorCause = {};

  if ('code' in e.cause) {
    cause.code = e.cause.code;
  }

  if ('message' in e.cause) {
    cause.message = e.cause.message;
  }

  return cause;
}
