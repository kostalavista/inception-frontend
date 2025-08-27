import { useEffect, useState } from 'react';

import { t } from 'modules/i18n';
import { closeNotification, showNotification } from 'modules/notifications';

import { useConnectMutation } from '../actions/connect';
import { CONNECTION_CACHE_KEY } from '../const';
import { removeStoredWalletId, restoreWalletId } from '../utils/storeWalletId';

const NOTIFICATION_KEY = 'restoreConnection';
const CONNECT_TIMEOUT_MS = 500;
const NOTIFICATION_TIMEOUT_MS = CONNECT_TIMEOUT_MS + 100;
const RESET_TIMEOUT_MS = 10_000;

export const useRestoreConnection = (): boolean => {
  const [isProviderConnectionAttempted, setProviderConnectionAttempted] =
    useState(false);

  const [connect, { isLoading, reset }] = useConnectMutation({
    fixedCacheKey: CONNECTION_CACHE_KEY,
  });

  useEffect(() => {
    const walletId = restoreWalletId();

    if (walletId) {
      const notificationTimeoutId = setTimeout(() => {
        showNotification({
          persist: true,
          key: NOTIFICATION_KEY,
          message: t('notification.restore-connection'),
          variant: 'info',
        });
      }, NOTIFICATION_TIMEOUT_MS);

      const connectTimeoutId = setTimeout(() => {
        removeStoredWalletId();

        connect(walletId)
          .unwrap()
          .finally(() => {
            clearTimeout(notificationTimeoutId);
            closeNotification(NOTIFICATION_KEY);
            setProviderConnectionAttempted(true);
          });
      }, CONNECT_TIMEOUT_MS);

      return () => {
        clearTimeout(connectTimeoutId);
        clearTimeout(notificationTimeoutId);
      };
    }

    setProviderConnectionAttempted(true);
  }, [connect]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (!isProviderConnectionAttempted && isLoading) {
        reset();
        setProviderConnectionAttempted(true);
        closeNotification(NOTIFICATION_KEY);
      }
    }, RESET_TIMEOUT_MS);

    return () => clearTimeout(timeoutId);
  }, [reset, isProviderConnectionAttempted, isLoading]);

  return isProviderConnectionAttempted;
};
