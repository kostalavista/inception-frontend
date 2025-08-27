import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { skipToken } from '@reduxjs/toolkit/dist/query';

import { IClaimTxData, OTokenToRestake, TTokenToRestake } from 'modules/api';
import { useTxReceipt } from 'modules/common/hooks/useTxReceipt';
import { isNativeTokenValid } from 'modules/common/utils/isTokenValid';
import { useGetClaimTxDataQuery } from 'modules/dashboard/actions/getClaimTxData';
import { dashboardRouteConfig } from 'modules/dashboard/dashboardRouteConfig';
import { useTranslation } from 'modules/i18n';
import { CommonCacheTags, DashboardCacheTags, web3Api } from 'store/web3Api';

import { translation } from './translation';

const DEFAULT_TOKEN = OTokenToRestake.stETH;

interface IUseClaimStatus extends Partial<IClaimTxData> {
  closeLink: string;
  isError: boolean;
  isLoading: boolean;
  isClaimDataLoading: boolean;
  isClaimDataError: boolean;
  title?: string;
  txHash?: string;
  token: TTokenToRestake;
}

export const useClaimStatus = (): IUseClaimStatus => {
  const dispatch = useDispatch();
  const { t, keys } = useTranslation(translation);
  const { txHash, token: tokenParam } =
    dashboardRouteConfig.claimStatus.useParams();

  const token = isNativeTokenValid(tokenParam) ? tokenParam : DEFAULT_TOKEN;

  const {
    isLoading: isClaimLoading,
    isSuccessful: isClaimSuccessful,
    blockNumber,
    from,
  } = useTxReceipt(txHash);

  const {
    data: claimData,
    isLoading: isClaimDataLoading,
    isError: isClaimDataError,
  } = useGetClaimTxDataQuery(
    !isClaimSuccessful || !from || !blockNumber || !token
      ? skipToken
      : { from, blockNumber, token },
  );

  const getTitle = () => {
    if (isClaimLoading) {
      return t(keys.inProgressTitle);
    }

    if (isClaimSuccessful) {
      return t(keys.successTitle);
    }

    return undefined;
  };

  useEffect(() => {
    if (isClaimSuccessful) {
      dispatch(
        web3Api.util.invalidateTags([
          DashboardCacheTags.isAbleToClaim,
          DashboardCacheTags.pendingUstakes,
          DashboardCacheTags.history,
          CommonCacheTags.tokenBalance,
        ]),
      );
    }
  }, [isClaimSuccessful, dispatch]);

  return {
    ...claimData,
    closeLink: dashboardRouteConfig.portfolio.generatePath(),
    isClaimDataError,
    isClaimDataLoading: isClaimLoading || isClaimDataLoading,
    isError: !isClaimSuccessful,
    isLoading: isClaimLoading,
    title: getTitle(),
    txHash,
    token,
  };
};
