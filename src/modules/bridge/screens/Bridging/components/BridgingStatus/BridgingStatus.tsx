import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Divider } from '@mui/material';

import {
  SWITCH_CACHE_KEY,
  useProviderConnect,
  useSwitchNetworkMutation,
} from 'modules/auth';
import { resetBridge, selectBridge } from 'modules/bridge/store/bridge';
import { TxStatusHash } from 'modules/common/components/TxStatus/TxStatusHash';
import { useTranslation } from 'modules/i18n';
import { CommonCacheTags, web3Api } from 'store/web3Api';

import { useBridgeDepositStatus } from '../../hooks/useBridgeDepositStatus';
import { useBridgeWithdrawStatus } from '../../hooks/useBridgeWithdrawStatus';
import { BridgingStatusItem } from '../BridgingStatusItem';
import { Actions } from './Actions';
import { translation } from './translation';
import { useBridgingGroupStyles } from './useBridgingStatusStyles';

export function BridgingStatus(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { chainId } = useProviderConnect();
  const dispatch = useDispatch();
  const { classes } = useBridgingGroupStyles();

  const bridgeState = useSelector(selectBridge);

  const {
    isLoading: isBridgeDepositLoading,
    isSuccess: isBridgeDepositSuccess,
    txh: bridgeDepositTxh,
    reset: bridgeDepositReset,
  } = useBridgeDepositStatus();

  const {
    isLoading: isBridgeWithdrawLoading,
    isSuccess: isBridgeWithdrawSuccess,
    txh: bridgewidthdrawTxh,
    reset: bridgeWithdrawReset,
  } = useBridgeWithdrawStatus();

  const [, { isLoading: isSwitchNetworkLoading }] = useSwitchNetworkMutation({
    fixedCacheKey: SWITCH_CACHE_KEY,
  });

  const isActualNetwork = chainId === bridgeState.toChainId;

  useEffect(() => {
    return () => {
      if (isBridgeWithdrawSuccess) {
        dispatch(web3Api.util.invalidateTags([CommonCacheTags.tokenBalance]));
        bridgeDepositReset();
        bridgeWithdrawReset();
        dispatch(resetBridge());
      }
    };
  }, [
    isBridgeWithdrawSuccess,
    dispatch,
    bridgeDepositReset,
    bridgeWithdrawReset,
  ]);

  return (
    <div className={classes.root}>
      <div className={classes.content}>
        <BridgingStatusItem
          isLoading={isBridgeDepositLoading}
          isSuccess={isBridgeDepositSuccess}
          label={t(keys.send)}
        >
          {bridgeDepositTxh && (
            <TxStatusHash
              chainId={bridgeState.fromChainId}
              txHash={bridgeDepositTxh}
            />
          )}
        </BridgingStatusItem>

        <Divider className={classes.divider} />

        <BridgingStatusItem
          isLoading={isSwitchNetworkLoading}
          isSuccess={isActualNetwork}
          label={t(keys.switchNetwork)}
        />

        <Divider className={classes.divider} />

        <BridgingStatusItem
          isLoading={isBridgeWithdrawLoading}
          isSuccess={isBridgeWithdrawSuccess}
          label={t(keys.claim)}
        >
          {bridgewidthdrawTxh && (
            <TxStatusHash
              chainId={bridgeState.toChainId}
              txHash={bridgewidthdrawTxh}
            />
          )}
        </BridgingStatusItem>
      </div>

      {isActualNetwork && (
        <div className={classes.alert}>{t(keys.claimAlert)}</div>
      )}

      <Actions />
    </div>
  );
}
