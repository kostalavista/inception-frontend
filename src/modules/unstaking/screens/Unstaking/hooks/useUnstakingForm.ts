import { FormEventHandler, useCallback, useMemo } from 'react';
import { SubmitHandler, useForm, UseFormReturn } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { EEthereumNetworkId } from '@ankr.com/provider';
import BigNumber from 'bignumber.js';

import {
  getNativeToken,
  OInceptionToken,
  OWithdrawMethod,
  TInceptionToken,
} from 'modules/api';
import {
  ACTION_CACHE_TIME,
  ETH_NETWORK_BY_ENV,
  ZERO,
} from 'modules/common/const';
import { availableTokens } from 'modules/common/featureConfig';
import { getRestakingTokenNetworks } from 'modules/common/utils/getTokenNetworks';
import { isInceptionTokenValid } from 'modules/common/utils/isTokenValid';
import { useGetFlashCapacityQuery } from 'modules/unstaking/actions/getFlashCapacity';
import {
  IUnstakeArgs,
  useUnstakeMutation,
} from 'modules/unstaking/actions/unstake';
import { UNSTAKE_CACHE_KEY } from 'modules/unstaking/const';
import { unstakingRouteConfig } from 'modules/unstaking/getUnstakingRoutes';

import { IUnstakingFormData } from '../types';
import { useUnstakingAppModeWatcher } from './useUnstakingAppModeWatcher';

interface IUseUnstakingForm {
  form: UseFormReturn<IUnstakingFormData>;
  isSubmitting: boolean;
  onSubmit: FormEventHandler<HTMLFormElement>;
  flashCapacity: BigNumber;
  isFlashCapacityLoading: boolean;
  isFlashCapacityInsufficient: boolean;
}

const DEFAULT_TOKEN = OInceptionToken.instETH;

export const useUnstakingForm = (): IUseUnstakingForm => {
  const navigate = useNavigate();
  const params = unstakingRouteConfig.unstaking.useParams();

  const defaultToken = validateToken(params.inceptionToken)
    ? params.inceptionToken
    : DEFAULT_TOKEN;

  const defaultChainId = validateChainId(defaultToken, params.chainId)
    ? +params.chainId
    : ETH_NETWORK_BY_ENV;

  const defaultValues = useMemo(
    () => ({
      token: defaultToken,
      amount: '',
      method: OWithdrawMethod.flashWithdraw,
      fromChainId: defaultChainId,
    }),
    [defaultToken, defaultChainId],
  );

  const form = useForm<IUnstakingFormData>({
    defaultValues,
  });

  useUnstakingAppModeWatcher(form);

  const [token, fromChainId] = form.watch(['token', 'fromChainId']);

  const [unstake, { isLoading: isUnstakeLoading }] = useUnstakeMutation({
    fixedCacheKey: UNSTAKE_CACHE_KEY,
  });

  const { data: flashCapacity = ZERO, isLoading: isFlashCapacityLoading } =
    useGetFlashCapacityQuery(
      { token, chainId: fromChainId },
      {
        refetchOnMountOrArgChange: ACTION_CACHE_TIME,
      },
    );

  const [amountValue, unstakingMethod] = form.watch(['amount', 'method']);

  const isFlashCapacityInsufficient = useMemo(() => {
    if (unstakingMethod !== OWithdrawMethod.flashWithdraw) return false;

    if (!amountValue) return flashCapacity.isZero();

    return new BigNumber(amountValue).gt(flashCapacity);
  }, [unstakingMethod, amountValue, flashCapacity]);

  const onSubmit: SubmitHandler<IUnstakingFormData> = useCallback(
    data => {
      if (isFlashCapacityInsufficient) return;

      const { amount, method } = data;

      const unstakeArgs: IUnstakeArgs = {
        amount: new BigNumber(amount),
        token,
        method,
        chainId: fromChainId,
      };

      void unstake(unstakeArgs)
        .unwrap()
        .then(txHash => {
          const unstakingStatusPath =
            unstakingRouteConfig.unstakingStatus.generatePath({
              txHash,
              inceptionToken: token,
              chainId: fromChainId.toString(),
            });

          navigate(unstakingStatusPath);
        });
    },
    [token, fromChainId, navigate, unstake, isFlashCapacityInsufficient],
  );

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    isSubmitting: isUnstakeLoading,
    flashCapacity,
    isFlashCapacityLoading,
    isFlashCapacityInsufficient,
  };
};

function validateToken(token?: string): token is TInceptionToken {
  return isInceptionTokenValid(token) && availableTokens[getNativeToken(token)];
}

function validateChainId(
  token: TInceptionToken,
  chainId?: string,
): chainId is `${EEthereumNetworkId}` {
  const availableChains = getRestakingTokenNetworks(token);

  return chainId ? availableChains.includes(+chainId) : false;
}
