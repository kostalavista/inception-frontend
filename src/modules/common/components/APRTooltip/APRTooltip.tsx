import React, { ReactElement, useMemo } from 'react';
import { Box, Skeleton } from '@mui/material';

import { ReactComponent as EigenLayerIcon } from 'assets/icons/eigen-layer-rounded-icon.svg';
import { ReactComponent as InceptionIcon } from 'assets/icons/inception-white-logo.svg';
import { ReactComponent as StarsIcon } from 'assets/icons/stars-icon.svg';
import { getInceptionToken, TTokenToRestake } from 'modules/api';
import {
  defaultLrtAPRs,
  useGetLrtAPRQuery,
} from 'modules/common/actions/getLrtAPR';
import {
  defaultLstAPRs,
  useGetLstAPRQuery,
} from 'modules/common/actions/getLstAPR';
import { useAPRTooltipStyles } from 'modules/common/components/APRTooltip/useAPRTooltipStyles';
import { ACTION_CACHE_TIME_LONG, ZERO } from 'modules/common/const';
import { useAvarageUserApr } from 'modules/common/hooks/useAvarageUserApr';
import { useTranslation } from 'modules/i18n';

import { ITooltipProps, Tooltip } from '../Tooltip';
import { translation } from './translation';

interface IAPRTooltipProps extends Omit<ITooltipProps, 'children' | 'title'> {
  token?: TTokenToRestake | null;
  is7dAPR?: boolean;
}

export function APRTooltip({
  token = null,
  is7dAPR = false,
  className,
  ...props
}: IAPRTooltipProps): ReactElement {
  const { classes, cx } = useAPRTooltipStyles();
  const { t, keys } = useTranslation(translation);

  const {
    data: lstAprs = defaultLstAPRs,
    isLoading: isTokenStakingAPRLoading,
  } = useGetLstAPRQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
  });

  const {
    data: lrtAprs = defaultLrtAPRs,
    isLoading: isTokenRestakingAPRLoading,
  } = useGetLrtAPRQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
  });

  const {
    avgLstApr,
    avgLrtApr,
    isLoading: isTotalAvgAPRLoading,
  } = useAvarageUserApr();

  const isStakingAPRLoading = token
    ? isTokenStakingAPRLoading
    : isTotalAvgAPRLoading;

  const inceptionToken = token ? getInceptionToken(token) : null;

  const stakingAPR = useMemo(
    () => (token ? lstAprs[token] : avgLstApr),
    [token, lstAprs, avgLstApr],
  );
  const restakingAPR = useMemo(() => {
    if (!inceptionToken) return avgLrtApr;

    const lrtApr = lrtAprs[inceptionToken].minus(stakingAPR);

    return lrtApr.isLessThanOrEqualTo(ZERO) ? ZERO : lrtApr;
  }, [inceptionToken, stakingAPR, lrtAprs, avgLrtApr]);

  const skeleton = <Skeleton className={classes.skeleton} sx={{ width: 20 }} />;

  return (
    <Tooltip
      {...props}
      classes={{
        popper: classes.separatedTooltipPopper,
        tooltip: classes.separatedTooltip,
      }}
      title={
        <div>
          <div className={cx(classes.list, classes.topTitle)}>
            <div className={classes.listItem}>
              <span>{is7dAPR ? t(keys.stakingAPR7d) : t(keys.stakingAPR)}</span>

              {isStakingAPRLoading ? (
                skeleton
              ) : (
                <b>
                  {t('unit.percentage-value', {
                    value: stakingAPR?.decimalPlaces(2).toFormat(),
                  })}
                </b>
              )}
            </div>

            <div className={classes.listItem}>
              <span>
                {is7dAPR ? t(keys.restakingAPR7d) : t(keys.restakingAPR)}
              </span>

              {isTokenRestakingAPRLoading ? (
                skeleton
              ) : (
                <b>
                  {restakingAPR.isZero()
                    ? t('validation.soon')
                    : t('unit.percentage-value', {
                        value: restakingAPR?.decimalPlaces(2).toFormat(),
                      })}
                </b>
              )}
            </div>
          </div>

          <div className={cx(classes.list, classes.bottomTitle)}>
            <span>{t(keys.additionalRewards)}:</span>

            <div className={classes.reward}>
              <EigenLayerIcon className={classes.rewardIcon} />

              <span>{t(keys.eigenLayerPoints)}</span>
            </div>

            <div className={classes.reward}>
              <InceptionIcon className={classes.rewardIcon} />

              <span>{t(keys.inceptionTotems)}</span>
            </div>
          </div>
        </div>
      }
      variant="light"
    >
      <Box
        className={className}
        component="i"
        sx={{ display: 'flex', cursor: 'pointer' }}
      >
        <StarsIcon />
      </Box>
    </Tooltip>
  );
}
