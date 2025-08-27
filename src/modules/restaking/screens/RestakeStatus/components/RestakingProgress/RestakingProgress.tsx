import { Link } from 'react-router-dom';
import { Button as MuiButton, ButtonProps } from '@mui/material';

import { Button } from 'modules/common/components/Button';
import { NetworkIcon } from 'modules/common/components/NetworkIcon';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import { getChainTitleById } from 'modules/common/utils/getChainTitleById';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { dashboardRouteConfig } from 'modules/dashboard';
import { useTranslation } from 'modules/i18n';
import { useRestakingProgress } from 'modules/restaking/screens/RestakeStatus/components/RestakingProgress/useRestakingProgress';

import { ProgressItem } from '../ProgressItem';
import { ReactComponent as RestakingIcon } from './assets/restaking.svg';
import { translation } from './translation';
import { useRestakingProgressStyles } from './useRestakingProgressStyles';

const commonButtonProps: Pick<ButtonProps, 'variant' | 'fullWidth' | 'size'> = {
  variant: 'contained',
  fullWidth: true,
  size: 'large',
};

export function RestakingProgress(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes } = useRestakingProgressStyles();

  const {
    amount,
    inputAmount,
    isAddTokenLoading,
    isApproveButtonShown,
    isApproveLoading,
    isApproveSuccessful,
    isDepositLoading,
    isDepositSuccessful,
    isRestakingButtonShown,
    skipApprove,
    token,
    inceptionToken,
    handleAddTokenToWallet,
    handleApprove,
    handleDeposit,
    chainId,
  } = useRestakingProgress();

  const tokenName = getTokenNameById(token);
  const resultTokenName = getTokenNameById(inceptionToken);

  return (
    <div className={classes.root}>
      <div className={classes.title}>
        <RestakingIcon />

        {isDepositSuccessful ? t(keys.titleSuccess) : t(keys.title)}
      </div>

      <div className={classes.form}>
        <div className={classes.summary}>
          <div className={classes.item}>
            {t(keys.amount)}

            <div className={classes.amountWrap}>
              <div className={classes.amount}>
                {inputAmount.decimalPlaces(8).toFormat()}
              </div>

              <div className={classes.asset}>
                <TokenIcon sx={{ width: 24, height: 24 }} token={token} />

                {tokenName}
              </div>
            </div>
          </div>

          <div className={classes.item}>
            {t(keys.network)}

            <div className={classes.asset}>
              <NetworkIcon chainId={chainId} sx={{ width: 24, height: 24 }} />

              {getChainTitleById(chainId)}
            </div>
          </div>

          <div className={classes.item}>
            {t(keys.amountToReceive)}

            <div className={classes.amountWrap}>
              <div className={classes.amount}>
                {amount.decimalPlaces(8).toFormat()}
              </div>

              <div className={classes.asset}>
                <TokenIcon
                  sx={{ width: 24, height: 24 }}
                  token={inceptionToken}
                />

                {resultTokenName}
              </div>
            </div>
          </div>
        </div>

        <ul className={classes.progressList}>
          {!skipApprove && (
            <ProgressItem
              isLoading={isApproveLoading}
              isSuccess={isApproveSuccessful}
              title={t(keys.approve)}
              titleSuccess={t(keys.approved)}
            />
          )}

          <ProgressItem
            isLoading={isDepositLoading}
            isSuccess={isDepositSuccessful}
            title={t(keys.restake)}
            titleSuccess={t(keys.restaked)}
          />
        </ul>

        {!isDepositSuccessful && (
          <div className={classes.notification}>{t(keys.description)}</div>
        )}

        {isApproveButtonShown && (
          <Button
            {...commonButtonProps}
            className={classes.action}
            disabled={isApproveLoading || isApproveSuccessful}
            isLoading={isApproveLoading}
            onClick={handleApprove}
          >
            {isApproveLoading ? t(keys.loading) : t(keys.approve)}
          </Button>
        )}

        {isRestakingButtonShown && (
          <Button
            {...commonButtonProps}
            className={classes.action}
            disabled={isDepositLoading || isDepositSuccessful}
            isLoading={isDepositLoading}
            onClick={handleDeposit}
          >
            {isDepositLoading ? t(keys.loading) : t(keys.restake)}
          </Button>
        )}

        {isDepositSuccessful && (
          <div>
            <Button
              {...commonButtonProps}
              disabled={isAddTokenLoading}
              isLoading={isAddTokenLoading}
              sx={{ mb: 0.5 }}
              onClick={handleAddTokenToWallet}
            >
              {t(keys.addToWallet, { token: resultTokenName })}
            </Button>

            <MuiButton
              {...commonButtonProps}
              className={classes.portfolio}
              color="secondary"
              component={Link}
              to={dashboardRouteConfig.portfolio.generatePath()}
            >
              {t(keys.toPortfolio)}
            </MuiButton>
          </div>
        )}
      </div>
    </div>
  );
}
