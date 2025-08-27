import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import BigNumber from 'bignumber.js';

import {
  SWITCH_CACHE_KEY,
  useProviderConnect,
  useSwitchNetworkMutation,
} from 'modules/auth';
import { useBridgeDepositMutation } from 'modules/bridge/actions/bridgeDeposit';
import { useBridgeWithdrawMutation } from 'modules/bridge/actions/bridgeWithdraw';
import { useGetNotarizedDataQuery } from 'modules/bridge/actions/getNotarizedData';
import {
  BRIDGE_DEPOSIT_CACHE_KEY,
  BRIDGE_WITHDRAW_CACHE_KEY,
} from 'modules/bridge/const';
import { bridgeRouteConfig } from 'modules/bridge/getBridgeRoutes';
import { selectBridge } from 'modules/bridge/store/bridge';
import { Button } from 'modules/common/components/Button';
import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';
import { useTranslation } from 'modules/i18n';

import { useBridgeDepositStatus } from '../../hooks/useBridgeDepositStatus';
import { useBridgeWithdrawStatus } from '../../hooks/useBridgeWithdrawStatus';
import { translation } from './translation';
import { useBridgingGroupStyles } from './useBridgingStatusStyles';

export function Actions(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { chainId } = useProviderConnect();
  const navigate = useNavigate();

  const { classes } = useBridgingGroupStyles();

  const bridgeState = useSelector(selectBridge);

  const [switchNetwork, { isLoading: isSwitchNetworkLoading }] =
    useSwitchNetworkMutation({
      fixedCacheKey: SWITCH_CACHE_KEY,
    });

  const [bridgeDeposit] = useBridgeDepositMutation({
    fixedCacheKey: BRIDGE_DEPOSIT_CACHE_KEY,
  });

  const [bridgeWithdraw] = useBridgeWithdrawMutation({
    fixedCacheKey: BRIDGE_WITHDRAW_CACHE_KEY,
  });

  const {
    isLoading: isBridgeDepositLoading,
    isSuccess: isBridgeDepositSuccess,
    txh: bridgeDepositTxh,
  } = useBridgeDepositStatus();

  const {
    isLoading: isBridgeWithdrawLoading,
    isSuccess: isBridgeWithdrawSuccess,
  } = useBridgeWithdrawStatus();

  const { data: notarizedData } = useGetNotarizedDataQuery(
    {
      txHash: bridgeDepositTxh ?? '',
      chainId: bridgeState.fromChainId,
    },
    {
      skip: !bridgeDepositTxh,
    },
  );

  const isActualNetwork = chainId === bridgeState.toChainId;

  const getActionText = () => {
    if (!isBridgeDepositSuccess) {
      return t(keys.send);
    }

    if (!isActualNetwork) {
      return t(keys.switchNetwork);
    }

    if (!isBridgeWithdrawSuccess) {
      return t(keys.claim);
    }

    return t(keys.close);
  };

  const handleClick = () => {
    const amount = new BigNumber(bridgeState.amount);

    if (!isBridgeDepositSuccess) {
      return bridgeDeposit({
        amount,
        token: bridgeState.token,
        fromChainId: bridgeState.fromChainId,
        toChainId: bridgeState.toChainId,
        receiver: bridgeState.receiver,
        isXERC20: !isTokenHomechain(bridgeState.fromChainId, bridgeState.token),
      });
    }

    if (!isActualNetwork) {
      return switchNetwork(bridgeState.toChainId);
    }

    if (!isBridgeWithdrawSuccess) {
      return bridgeWithdraw({
        txHash: bridgeDepositTxh ?? '',
        fromChainId: bridgeState.fromChainId,
        rawPayload: notarizedData?.rawPayload ?? '',
        newSignature: notarizedData?.newSignature ?? '',
      });
    }

    return navigate(bridgeRouteConfig.bridge.generatePath());
  };

  const isLoading =
    isBridgeDepositLoading || isSwitchNetworkLoading || isBridgeWithdrawLoading;

  return (
    <Button
      fullWidth
      className={classes.action}
      disabled={isLoading}
      isLoading={isLoading}
      size="large"
      variant="contained"
      onClick={handleClick}
    >
      {isLoading ? t(keys.loading) : getActionText()}
    </Button>
  );
}
