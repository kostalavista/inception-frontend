import { ReactNode } from 'react';
import {
  Box,
  Collapse,
  IconButton,
  Paper,
  Skeleton,
  Typography,
} from '@mui/material';
import BigNumber from 'bignumber.js';

import { TTokenToRestake } from 'modules/api';
import { Button } from 'modules/common/components/Button';
import { InfoIconWithTooltip } from 'modules/common/components/InfoIconWithTooltip';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import { DECIMAL_PLACES, DECIMAL_PLACES_USD, ZERO } from 'modules/common/const';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { useTranslation } from 'modules/i18n';

import { ReactComponent as AngleDownIcon } from './assets/angle-down.svg';
import { translation } from './translation';
import { useAssetCardStyles } from './useAssetCardStyles';

interface IAssetCardProps {
  amount?: BigNumber;
  claimableBalance: BigNumber;
  usdAmount?: BigNumber;
  isAbleToClaim: boolean;
  isAbleToClaimLoading: boolean;
  isClaimLoading: boolean;
  isLastUnstakeDateLoading?: boolean;
  isUsdAmountLoading?: boolean;
  token: TTokenToRestake;
  unstakingPeriod: number;
  isHistoryShown?: boolean;
  historySlot?: ReactNode;
  onClaimClick: VoidFunction;
  onExpandBtnClick: VoidFunction;
}

export function AssetCard({
  amount = ZERO,
  usdAmount = ZERO,
  claimableBalance,
  isAbleToClaim,
  isAbleToClaimLoading,
  isClaimLoading,
  isLastUnstakeDateLoading,
  isUsdAmountLoading,
  isHistoryShown,
  token,
  unstakingPeriod,
  historySlot,
  onClaimClick,
  onExpandBtnClick,
}: IAssetCardProps): JSX.Element {
  const { classes, cx } = useAssetCardStyles();
  const { t, keys } = useTranslation(translation);

  const claimPeriodText = t(`unit.${unstakingPeriod > 1 ? 'days' : 'day'}`, {
    value: unstakingPeriod,
  });

  const amountText = t('unit.token-value', {
    token: getTokenNameById(token),
    value: amount.decimalPlaces(DECIMAL_PLACES).toFormat(),
  });

  const usdAmountText = t('unit.usd-value', {
    value: usdAmount.decimalPlaces(DECIMAL_PLACES_USD).toFormat(),
  });

  const claimableBalanceText = t('unit.token-value', {
    token: getTokenNameById(token),
    value: claimableBalance.decimalPlaces(DECIMAL_PLACES).toFormat(),
  });

  const actionsSlot = isAbleToClaim ? (
    <Button
      className={classes.button}
      color="primary"
      disabled={isClaimLoading}
      isLoading={isClaimLoading}
      variant="contained"
      onClick={onClaimClick}
    >
      {t(keys.claimBtn)}

      <span>{claimableBalanceText}</span>
    </Button>
  ) : (
    <div className={classes.inProgressLabel}>
      {t(keys.unstakingInProgress)}

      <InfoIconWithTooltip placement="bottom-end">
        <div className={classes.tooltipContent}>
          {t(keys.unstakeTooltip, {
            period: claimPeriodText,
          })}
        </div>
      </InfoIconWithTooltip>
    </div>
  );

  return (
    <Paper className={classes.root}>
      <div className={classes.info}>
        <Box className={classes.amountInfo}>
          <TokenIcon className={classes.tokenIcon} token={token} />

          <div className={classes.amountBox}>
            <Typography className={classes.amount}>{amountText}</Typography>

            <Typography className={classes.usdAmount}>
              {isUsdAmountLoading ? (
                <Skeleton component="span" width={40} />
              ) : (
                usdAmountText
              )}
            </Typography>
          </div>
        </Box>

        <div className={classes.buttonsBox}>
          {isAbleToClaimLoading || isLastUnstakeDateLoading ? (
            <Skeleton className={classes.button} />
          ) : (
            actionsSlot
          )}

          <IconButton className={classes.expandBtn} onClick={onExpandBtnClick}>
            <AngleDownIcon
              className={cx(
                classes.expandIcon,
                isHistoryShown && classes.expandIconActive,
              )}
            />
          </IconButton>
        </div>
      </div>

      <Collapse
        classes={{
          wrapperInner: classes.historyWrapper,
        }}
        in={isHistoryShown}
      >
        {historySlot}
      </Collapse>
    </Paper>
  );
}
