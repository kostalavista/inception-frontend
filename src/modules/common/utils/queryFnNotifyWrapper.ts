import { queryFnNotificationWrapper } from '@ankr.com/utils';

import { t } from 'modules/i18n';
import {
  closeNotification,
  getNotificationKey,
  showNotification,
} from 'modules/notifications';

import { getErrorMessage } from './getErrorMessage';
import { getIsReactSnap } from './getIsReactSnap';

export const queryFnNotifyWrapper = queryFnNotificationWrapper({
  onNotification({ api, error, onError }) {
    const message =
      typeof onError === 'function' ? onError(error) : getErrorMessage(error);

    const isReactSnap = getIsReactSnap();
    if (isReactSnap) {
      return;
    }

    showNotification({
      key: api.endpoint,
      message,
      variant: 'error',
    });
  },

  onBeforeQuery: ({ api }) => {
    showNotification({
      key: getNotificationKey(api.endpoint),
      message: t('wallets.confirm-txn'),
      variant: 'info',
      autoHideDuration: null,
    });
  },

  onAfterQuery: ({ api }) => {
    const key = getNotificationKey(api.endpoint);
    closeNotification(key);
  },
});
