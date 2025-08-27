import { useCallback } from 'react';
import { IWalletConnectBtn } from '@ankr.com/provider';

import { useProviderConnect } from 'modules/auth/hooks/useProviderConnect';
import { useDetectMobile } from 'modules/common/hooks/useDetectMobile';

import { IConnectBtnProps } from './ConnectBtn';

type TConnectBtnAdapter = Omit<IConnectBtnProps, 'title' | 'iconSlot'>;

export const useConnectBtnAdapter = ({
  deepLink,
  downloadUrl,
  isInjected,
  walletId,
  isDisabled,
}: IWalletConnectBtn): TConnectBtnAdapter => {
  const { connect, isLoading, isConnected } = useProviderConnect();
  const isMobile = useDetectMobile();
  const conditionalDeepLink = isMobile ? deepLink : undefined;
  const conditionalDownloadUrl = isInjected ? undefined : downloadUrl;
  const link = conditionalDeepLink ?? conditionalDownloadUrl;

  const handleClick = useCallback(() => {
    connect(walletId);
  }, [connect, walletId]);

  return {
    link: isInjected ? undefined : link,
    isDisabled: isDisabled || isLoading || isConnected,
    withInstallLabel: !isMobile && !!conditionalDownloadUrl,
    onClick: handleClick,
  };
};
