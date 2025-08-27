import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';
import Web3 from 'web3-utils';

import { TInceptionToken } from 'modules/api';
import { bridgeRouteConfig } from 'modules/bridge/getBridgeRoutes';
import { selectBridge, setBridge } from 'modules/bridge/store/bridge';
import { getEthConfig } from 'modules/common/ethConfig';
import { availableBridgeTokens } from 'modules/common/featureConfig';
import { validateTxHash } from 'modules/common/utils/validateTxHash';

export function useValidateParams(): void {
  const {
    fromChainId,
    toChainId,
    inceptionToken,
    amount,
    sender,
    receiver,
    tx,
  } = bridgeRouteConfig.bridging.useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const bridgeState = useSelector(selectBridge);

  useEffect(() => {
    const validParams =
      validateToken(inceptionToken) &&
      validateChainId(fromChainId) &&
      validateChainId(toChainId) &&
      validateAmount(amount) &&
      validateTxHash(tx) &&
      validateAddress(sender) &&
      validateAddress(receiver);

    if (validParams) {
      dispatch(
        setBridge({
          token: inceptionToken,
          fromChainId: +fromChainId,
          toChainId: +toChainId,
          amount,
          sender,
          receiver,
          depositTx: tx,
        }),
      );
    } else if (!bridgeState.amount) {
      navigate(bridgeRouteConfig.bridge.generatePath());
    }
  }, [
    fromChainId,
    toChainId,
    inceptionToken,
    amount,
    tx,
    sender,
    receiver,
    dispatch,
    navigate,
    bridgeState.amount,
  ]);
}

function validateToken(token?: string): token is TInceptionToken {
  return token
    ? token in availableBridgeTokens &&
        availableBridgeTokens[token as TInceptionToken]
    : false;
}

function validateChainId(chainId?: string): chainId is string {
  const availableNetworks = Object.keys(getEthConfig()).map(
    Number,
  ) as EEthereumNetworkId[];

  return chainId ? availableNetworks.includes(+chainId) : false;
}

function validateAmount(amount?: string): amount is string {
  if (!amount) return false;
  const amountBn = new BigNumber(amount);
  return !amountBn.isNaN() && !amountBn.isZero();
}

function validateAddress(address?: string): address is string {
  return address ? Web3.isAddress(address) : false;
}
