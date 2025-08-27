import { FormEventHandler, useEffect } from 'react';
import { SubmitHandler, useForm, UseFormReturn } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import { TInceptionToken } from 'modules/api';
import { useProviderConnect } from 'modules/auth';
import { useBridgeApproveMutation } from 'modules/bridge/actions/bridgeApprove';
import { useBridgeDepositMutation } from 'modules/bridge/actions/bridgeDeposit';
import {
  BRIDGE_APPROVE_CACHE_KEY,
  BRIDGE_DEPOSIT_CACHE_KEY,
} from 'modules/bridge/const';
import { bridgeRouteConfig } from 'modules/bridge/getBridgeRoutes';
import { getEthConfig } from 'modules/common/ethConfig';
import { availableBridgeTokens } from 'modules/common/featureConfig';
import { getTokenNetworks } from 'modules/common/utils/getTokenNetworks';
import { isTokenHomechain } from 'modules/common/utils/isTokenHomechain';

import { selectBridge, setBridge } from '../../../store/bridge';
import { TBridgeFormValues } from '../../../types';
import { useBridgeDepositStatus } from '../../Bridging/hooks/useBridgeDepositStatus';
import { useApproveStatus } from './useApproveStatus';
import { useBridgeAppModeWatcher } from './useBridgeAppModeWatcher';

interface IUseBridgeForm {
  onSubmit: FormEventHandler<HTMLFormElement>;
  form: UseFormReturn<TBridgeFormValues>;
}

export function useBridgeForm(): IUseBridgeForm {
  const { address = '', isLoading } = useProviderConnect();
  const params = bridgeRouteConfig.bridging.useParams();
  const dispatch = useDispatch();
  const bridgeState = useSelector(selectBridge);
  const navigate = useNavigate();

  const defaultToken = validateToken(params.inceptionToken)
    ? params.inceptionToken
    : bridgeState.token;
  const defaultFromChainId = validateChainId(params.fromChainId)
    ? +params.fromChainId
    : bridgeState.fromChainId;

  const tokenNetworks = getTokenNetworks(defaultToken);

  const defaultToChainId =
    tokenNetworks.find(chainId => chainId !== defaultFromChainId) ??
    tokenNetworks[0];

  const defaultValues: TBridgeFormValues = {
    amount: '',
    token: defaultToken,
    fromChainId: defaultFromChainId,
    toChainId: defaultToChainId,
    sender: address,
    receiver: '',
  };

  const form = useForm<TBridgeFormValues>({
    defaultValues,
    mode: 'all',
  });

  useBridgeAppModeWatcher(form);

  const [amount, token, fromChainId, toChainId, receiver] = form.watch([
    'amount',
    'token',
    'fromChainId',
    'toChainId',
    'receiver',
  ]);

  const { isSuccess: isApproveSuccess } = useApproveStatus({ amount, token });

  const [approve] = useBridgeApproveMutation({
    fixedCacheKey: BRIDGE_APPROVE_CACHE_KEY,
  });

  const [deposit] = useBridgeDepositMutation({
    fixedCacheKey: BRIDGE_DEPOSIT_CACHE_KEY,
  });

  const { txh: bridgeDepositTxh } = useBridgeDepositStatus();

  useEffect(() => {
    if (bridgeDepositTxh) navigate(bridgeRouteConfig.bridging.generatePath());
  }, [bridgeDepositTxh, navigate]);

  const onSubmit: SubmitHandler<TBridgeFormValues> = data => {
    dispatch(setBridge(data));

    const amount = new BigNumber(data.amount);

    const fromHomechain = isTokenHomechain(fromChainId, token);

    if (!isApproveSuccess && fromHomechain) {
      return approve({ amount, token, fromChainId });
    }

    void deposit({
      amount,
      token,
      fromChainId,
      toChainId,
      receiver,
      isXERC20: !fromHomechain,
    });
  };

  useEffect(() => {
    form.setValue('sender', address);

    if (!(isLoading || address)) {
      form.setValue('receiver', '');
    }
  }, [address, form, isLoading]);

  return {
    onSubmit: form.handleSubmit(onSubmit),
    form,
  };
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
