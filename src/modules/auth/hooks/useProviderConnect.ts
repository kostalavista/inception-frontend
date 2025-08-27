import { useCallback } from 'react';
import { EWalletId } from '@ankr.com/provider';

import { useConnectMutation } from '../actions/connect';
import { useDisconnectMutation } from '../actions/disconnect';
import { CONNECTION_CACHE_KEY } from '../const';

interface IProviderConnect {
  address?: string;
  chainId?: number;
  /** `true` if the connection is active. */
  isConnected: boolean;
  /** `true` if the connection is in progress. */
  isLoading: boolean;
  walletIcon?: string;
  walletId?: string;
  walletName?: string;
  connect: (walletId?: EWalletId) => void;
  disconnect: () => void;
}

export const useProviderConnect = (): IProviderConnect => {
  const [connect, { data, isLoading }] = useConnectMutation({
    fixedCacheKey: CONNECTION_CACHE_KEY,
  });

  const [disconnect] = useDisconnectMutation({
    fixedCacheKey: CONNECTION_CACHE_KEY,
  });

  const {
    address,
    chainId,
    isActive: isConnected = false,
    walletId,
    walletName,
  } = data ?? {};

  const handleDisconnect = useCallback(() => {
    const result = disconnect();
    result.reset();
  }, [disconnect]);

  return {
    address,
    chainId,
    isConnected,
    isLoading,
    walletId,
    walletName,
    connect,
    disconnect: handleDisconnect,
  };
};
