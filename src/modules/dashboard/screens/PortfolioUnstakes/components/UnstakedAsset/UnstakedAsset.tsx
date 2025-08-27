import React from 'react';

import { TTokenToRestake } from 'modules/api';
import { ZERO } from 'modules/common/const';

import { AssetCard } from '../AssetCard';
import { AssetHistory } from '../AssetHistory';
import { useAssetHistory } from '../AssetHistory/useAssetHistory';
import { useUnstakedAsset } from './useUnstakedAsset';

interface IUnstakedAssetProps {
  token: TTokenToRestake;
}

export function UnstakedAsset({
  token,
}: IUnstakedAssetProps): JSX.Element | null {
  const {
    isAbleToClaim,
    isAbleToClaimLoading,
    isClaimLoading,
    isLastUnstakeDateLoading,
    amount,
    unstakingPeriod,
    usdAmount,
    isHistoryShown,
    isUsdAmountLoading,
    onExpandBtnClick,
    onClaimClick,
  } = useUnstakedAsset(token);

  const { history, isLoading: isHistoryLoading } = useAssetHistory({
    token,
    isActive: true,
  });

  const claimableBalance = history.reduce((acc, event) => {
    const { nativeAmount = ZERO } = event.amounts;

    if (event.isPending || nativeAmount.isZero()) {
      return acc;
    }

    return acc.plus(nativeAmount);
  }, ZERO);

  if (amount.isZero()) {
    return null;
  }

  return (
    <AssetCard
      amount={amount}
      claimableBalance={claimableBalance}
      historySlot={
        <AssetHistory
          history={history}
          isLoading={isHistoryLoading}
          token={token}
        />
      }
      isAbleToClaim={isAbleToClaim}
      isAbleToClaimLoading={isAbleToClaimLoading || isHistoryLoading}
      isClaimLoading={isClaimLoading}
      isHistoryShown={isHistoryShown}
      isLastUnstakeDateLoading={isLastUnstakeDateLoading}
      isUsdAmountLoading={isUsdAmountLoading}
      token={token}
      unstakingPeriod={unstakingPeriod}
      usdAmount={usdAmount}
      onClaimClick={onClaimClick}
      onExpandBtnClick={onExpandBtnClick}
    />
  );
}
