import React from 'react';
import { Link } from 'react-router-dom';
import { Button as MuiButton, ButtonProps, Skeleton } from '@mui/material';

import { getNativeToken, OWithdrawMethod } from 'modules/api';
import { Button } from 'modules/common/components/Button';
import { NetworkIcon } from 'modules/common/components/NetworkIcon';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import { TxStatusHash } from 'modules/common/components/TxStatus/TxStatusHash';
import { getChainTitleById } from 'modules/common/utils/getChainTitleById';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { dashboardRouteConfig } from 'modules/dashboard';
import { useTranslation } from 'modules/i18n';

import { useUnstakeStatus } from '../../useUnstakeStatus';
import { ReactComponent as RestakingIcon } from './assets/restaking.svg';
import { translation } from './translation';
import { useUnstakingProgressStyles } from './useUnstakingProgressStyles';

const commonButtonProps: Pick<ButtonProps, 'variant' | 'fullWidth' | 'size'> = {
  variant: 'contained',
  fullWidth: true,
  size: 'large',
};

export function UnstakingProgress(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes } = useUnstakingProgressStyles();

  const {
    infoText,
    isUnstakeDataLoading,
    isUnstakeSuccessful,
    inceptionAmount,
    nativeTokenAmount,
    fee,
    token,
    chainId,
    withdrawMethod,
    txHash,
    title,
  } = useUnstakeStatus();

  const tokenName = getTokenNameById(token);
  const nativeToken = getNativeToken(token);
  const nativeTokenName = getTokenNameById(nativeToken);

  const skeleton = <Skeleton width={100} />;

  return (
    <div className={classes.root}>
      <div className={classes.title}>
        <RestakingIcon />

        {title}
      </div>

      <div className={classes.form}>
        <div className={classes.summary}>
          <div className={classes.item}>
            {t(keys.amount)}

            {isUnstakeDataLoading ? (
              skeleton
            ) : (
              <div className={classes.amountWrap}>
                <div className={classes.amount}>
                  {inceptionAmount?.decimalPlaces(8).toFormat()}
                </div>

                <div className={classes.asset}>
                  <TokenIcon sx={{ width: 24, height: 24 }} token={token} />

                  {tokenName}
                </div>
              </div>
            )}
          </div>

          <div className={classes.item}>
            {t(keys.network)}

            <div className={classes.asset}>
              <NetworkIcon chainId={chainId} sx={{ width: 24, height: 24 }} />

              {getChainTitleById(chainId)}
            </div>
          </div>

          <div className={classes.item}>
            {t(keys.commission)}

            {isUnstakeDataLoading ? (
              skeleton
            ) : (
              <div className={classes.amountWrap}>
                <div className={classes.amount}>
                  {fee?.decimalPlaces(8).toFormat()}
                </div>

                <div className={classes.asset}>
                  <TokenIcon
                    sx={{ width: 24, height: 24 }}
                    token={nativeToken}
                  />

                  {nativeTokenName}
                </div>
              </div>
            )}
          </div>

          <div className={classes.item}>
            {isUnstakeSuccessful &&
            withdrawMethod === OWithdrawMethod.flashWithdraw
              ? t(keys.amountReceived)
              : t(keys.amountToReceive)}

            {isUnstakeDataLoading ? (
              skeleton
            ) : (
              <div className={classes.amountWrap}>
                <div className={classes.amount}>
                  {nativeTokenAmount?.decimalPlaces(8).toFormat()}
                </div>

                <div className={classes.asset}>
                  <TokenIcon
                    sx={{ width: 24, height: 24 }}
                    token={nativeToken}
                  />

                  {nativeTokenName}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className={classes.progressList}>
          <div className={classes.status}>
            <div className={classes.label}>{t(keys.transactionHash)}</div>

            <div className={classes.value}>
              {txHash && <TxStatusHash chainId={chainId} txHash={txHash} />}
            </div>
          </div>
        </div>

        {withdrawMethod === OWithdrawMethod.withdraw && (
          <div className={classes.notification}>{infoText}</div>
        )}

        {isUnstakeDataLoading && (
          <Button
            {...commonButtonProps}
            disabled
            isLoading
            className={classes.action}
          >
            {t(keys.loading)}
          </Button>
        )}

        {!isUnstakeDataLoading && (
          <MuiButton
            {...commonButtonProps}
            color="primary"
            component={Link}
            to={dashboardRouteConfig.portfolio.generatePath()}
          >
            {t(keys.toPortfolio)}
          </MuiButton>
        )}
      </div>
    </div>
  );
}
