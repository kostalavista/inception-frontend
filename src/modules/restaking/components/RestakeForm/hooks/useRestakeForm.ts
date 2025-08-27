import { FormEventHandler } from 'react';
import { SubmitHandler, useForm, UseFormReturn } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import {
  getInceptionToken,
  getTokenAddress,
  getTokenToRestakeByAddress,
  OTokenToRestake,
  TTokenToRestake,
} from 'modules/api';
import { ETH_NETWORK_BY_ENV } from 'modules/common/const';
import { availableTokens } from 'modules/common/featureConfig';
import { useCookie3 } from 'modules/common/hooks/useCookie3';
import { getRestakingTokenNetworks } from 'modules/common/utils/getTokenNetworks';
import { isNativeTokenValid } from 'modules/common/utils/isTokenValid';
import { useReferral } from 'modules/referral';
import { useApproveMutation } from 'modules/restaking/actions/approve';
import { useDepositMutation } from 'modules/restaking/actions/deposit';
import { useSendEnsoTransactionMutation } from 'modules/restaking/actions/sendEnsoTransaction';
import {
  APPROVE_CACHE_KEY,
  DEPOSIT_CACHE_KEY,
  ENSO_TRANSACTION_CACHE_KEY,
} from 'modules/restaking/const';
import { useApproveSpender } from 'modules/restaking/hooks/useApproveSpender';
import { useApproveStatus } from 'modules/restaking/hooks/useApproveStatus';
import { useEnsoQuote } from 'modules/restaking/hooks/useEnsoQuote';
import { useIsExternalProvider } from 'modules/restaking/hooks/useIsExternalProvider';
import { restakingRouteConfig } from 'modules/restaking/restakingRouteConfig';
import { selectRestake, setRestake } from 'modules/restaking/store/restake';

import { RestakeFormValues } from '../types';
import { useRestakeAppModeWatcher } from './useRestakeAppModeWatcher';

interface IUseRestakeForm {
  onSubmit: FormEventHandler<HTMLFormElement>;
  form: UseFormReturn<RestakeFormValues>;
}

const DEFAULT_TOKEN = OTokenToRestake.stETH;

export function useRestakeForm(): IUseRestakeForm {
  const params = restakingRouteConfig.restake.useParams();
  const restakeState = useSelector(selectRestake);
  const dispatch = useDispatch();

  const cookie3 = useCookie3();
  const { referralCode } = useReferral();
  const navigate = useNavigate();

  const defaultToken = validateToken(params.token)
    ? params.token
    : DEFAULT_TOKEN;

  const defaultChainId = validateChainId(defaultToken, params.chainId)
    ? +params.chainId
    : ETH_NETWORK_BY_ENV;

  const defaultTokenAddress = getTokenAddress(defaultChainId, defaultToken);

  const defaultInceptionToken = getInceptionToken(defaultToken);

  const form = useForm<RestakeFormValues>({
    defaultValues: {
      ...restakeState,
      token: defaultToken,
      tokenAddress: defaultTokenAddress,
      inceptionToken: defaultInceptionToken,
      fromChainId: defaultChainId,
      toChainId: defaultChainId,
    },
    mode: 'all',
  });

  useRestakeAppModeWatcher(form);

  const [tokenAddress, inceptionToken, fromChainId] = form.watch([
    'tokenAddress',
    'inceptionToken',
    'fromChainId',
  ]);

  const isExternalProvider = useIsExternalProvider({
    tokenAddress,
    inceptionToken,
  });

  const { ensoQuote } = useEnsoQuote(form.getValues());

  const spender = useApproveSpender(form.getValues());

  const [approve] = useApproveMutation({
    fixedCacheKey: APPROVE_CACHE_KEY,
  });

  const [deposit] = useDepositMutation({
    fixedCacheKey: DEPOSIT_CACHE_KEY,
  });

  const [sendEnsoTransaction] = useSendEnsoTransactionMutation({
    fixedCacheKey: ENSO_TRANSACTION_CACHE_KEY,
  });

  const { isSuccess: isApproved } = useApproveStatus(form.getValues());

  const onSubmit: SubmitHandler<RestakeFormValues> = data => {
    cookie3?.trackEvent({
      category: 'Button',
      action: 'Click',
      name: 'Restake',
      value: +data.amount,
    });

    const { amount: amountString, tokenAddress } = data;

    const amount = new BigNumber(amountString);

    const token = getTokenToRestakeByAddress(tokenAddress);
    const isNativeToken = isNativeTokenValid(token);

    if (!isApproved) {
      if (!spender) return;

      void approve({
        tokenAddress,
        spender,
        amount,
        chainId: fromChainId,
      });
    } else if (isExternalProvider) {
      if (!ensoQuote) return;

      void sendEnsoTransaction(ensoQuote.transactionRequest);
    } else {
      if (!isNativeToken) return;

      void deposit({
        amount,
        token,
        chainId: fromChainId,
        referralCode,
      });
    }

    dispatch(setRestake(data));
    navigate(restakingRouteConfig.restakeStatus.generatePath());
  };

  return {
    onSubmit: form.handleSubmit(onSubmit),
    form,
  };
}

function validateToken(token?: string): token is TTokenToRestake {
  return isNativeTokenValid(token) && availableTokens[token];
}

function validateChainId(
  token: TTokenToRestake,
  chainId?: string,
): chainId is `${EEthereumNetworkId}` {
  const availableChains = getRestakingTokenNetworks(token);

  return chainId ? availableChains.includes(+chainId) : false;
}
