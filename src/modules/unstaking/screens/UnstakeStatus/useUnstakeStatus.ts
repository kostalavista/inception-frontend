import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { skipToken } from '@reduxjs/toolkit/dist/query';

import { OInceptionToken, TInceptionToken } from 'modules/api';
import { IUnstakeTxData } from 'modules/api/sdk/getUnstakeTxData';
import {
  ETH_NETWORK_BY_ENV,
  TOTAL_ETH_UNSTAKING_PERIOD,
  TOTAL_UNSTAKING_PERIOD,
} from 'modules/common/const';
import { getEthConfig } from 'modules/common/ethConfig';
import { useTxReceipt } from 'modules/common/hooks/useTxReceipt';
import { isInceptionTokenValid } from 'modules/common/utils/isTokenValid';
import { useTranslation } from 'modules/i18n';
import { useGetUnstakeTxDataQuery } from 'modules/unstaking/actions/getUnstakeTxData';
import { unstakingRouteConfig } from 'modules/unstaking/getUnstakingRoutes';
import { CommonCacheTags, DashboardCacheTags, web3Api } from 'store/web3Api';

import { translation } from './translation';

const DEFAULT_TOKEN = OInceptionToken.instETH;

interface IUseUnstakeStatus extends Partial<IUnstakeTxData> {
  closeLink: string;
  infoText: string;
  isError: boolean;
  isLoading: boolean;
  isUnstakeDataError: boolean;
  isUnstakeSuccessful: boolean;
  isUnstakeDataLoading: boolean;
  title?: string;
  txHash?: string;
  token: TInceptionToken;
  chainId: EEthereumNetworkId;
}

export const useUnstakeStatus = (): IUseUnstakeStatus => {
  const dispatch = useDispatch();
  const { t, keys } = useTranslation(translation);
  const {
    txHash,
    inceptionToken: tokenParam,
    chainId: chainIdParam,
  } = unstakingRouteConfig.unstakingStatus.useParams();

  const token = isInceptionTokenValid(tokenParam) ? tokenParam : DEFAULT_TOKEN;
  const chainId = validateChainId(chainIdParam)
    ? +chainIdParam
    : ETH_NETWORK_BY_ENV;

  const {
    isLoading: isUnstakeLoading,
    isSuccessful: isUnstakeSuccessful,
    from,
    blockNumber,
  } = useTxReceipt(txHash, chainId);

  const {
    data: unstakeData,
    isLoading: isUnstakeDataLoading,
    isError: isUnstakeDataError,
  } = useGetUnstakeTxDataQuery(
    !isUnstakeSuccessful || !from || !blockNumber
      ? skipToken
      : { from, blockNumber, token, chainId },
  );

  const getTitle = () => {
    if (isUnstakeLoading) {
      return t(keys.progressTitle);
    }

    if (isUnstakeSuccessful) {
      return t(keys.successTitle);
    }

    return undefined;
  };

  useEffect(() => {
    if (isUnstakeSuccessful) {
      dispatch(
        web3Api.util.invalidateTags([
          CommonCacheTags.tokenBalance,
          DashboardCacheTags.pendingUstakes,
          DashboardCacheTags.isAbleToClaim,
          DashboardCacheTags.history,
        ]),
      );
    }
  }, [isUnstakeSuccessful, dispatch]);

  const upToDays =
    token === OInceptionToken.inETH
      ? TOTAL_ETH_UNSTAKING_PERIOD
      : TOTAL_UNSTAKING_PERIOD;

  return {
    ...unstakeData,
    closeLink: unstakingRouteConfig.unstaking.generatePath(),
    infoText: t(keys.inceptionUnstakingInfo, {
      days: upToDays,
    }),
    isError: !isUnstakeSuccessful,
    isLoading: isUnstakeLoading,
    isUnstakeSuccessful,
    isUnstakeDataError,
    isUnstakeDataLoading: isUnstakeDataLoading || isUnstakeLoading,
    title: getTitle(),
    txHash,
    token,
    chainId,
  };
};

function validateChainId(chainId?: string): chainId is string {
  const availableNetworks = Object.keys(getEthConfig()).map(
    Number,
  ) as EEthereumNetworkId[];

  return chainId ? availableNetworks.includes(+chainId) : false;
}
