import React, { ReactNode } from 'react';
import { Skeleton, Typography } from '@mui/material';

import { InfoIconWithTooltip } from 'modules/common/components/InfoIconWithTooltip';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useBalanceStyles } from './useBalanceStyles';

const DEFAULT_BALANCE_VALUE = '--';

interface IBalanceProps {
  title?: string;
  titleTooltip?: string;
  value?: ReactNode;
  isLight?: boolean;
  isLoading?: boolean;
  iconSlot?: ReactNode;
  isComingSoon?: boolean;
}

export function Balance({
  title,
  titleTooltip,
  value = DEFAULT_BALANCE_VALUE,
  isLight,
  isLoading,
  iconSlot,
  isComingSoon,
}: IBalanceProps): JSX.Element {
  const { classes } = useBalanceStyles({ isLight });
  const { keys, t } = useTranslation(translation);

  const skeleton = (
    <Skeleton
      component="span"
      sx={{
        width: 40,
        bgcolor: isLight ? 'grey.900' : undefined,
      }}
    />
  );

  return (
    <>
      {title && (
        <Typography className={classes.title}>
          <span>{title}</span>

          {titleTooltip && (
            <InfoIconWithTooltip>{titleTooltip}</InfoIconWithTooltip>
          )}
        </Typography>
      )}

      <div>
        {isComingSoon ? (
          <span className={classes.comingSoon}>{t(keys.comingSoon)}</span>
        ) : (
          <span className={classes.value}>
            {iconSlot && <div className={classes.icon}>{iconSlot}</div>}

            {isLoading ? skeleton : value}
          </span>
        )}
      </div>
    </>
  );
}
