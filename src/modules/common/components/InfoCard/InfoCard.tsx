import { ReactNode } from 'react';
import { Skeleton, Typography } from '@mui/material';

import { InfoIconWithTooltip } from 'modules/common/components/InfoIconWithTooltip';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useInfoCardStyles } from './useInfoCardStyles';

interface IInfoCardProps {
  isComingSoon?: boolean;
  description: string;
  title: string;
  titleTooltip?: string;
  value?: ReactNode;
  withBackground?: boolean;
  isLoading?: boolean;
}

export function InfoCard({
  title,
  titleTooltip,
  value = '0',
  description,
  withBackground,
  isComingSoon,
  isLoading,
}: IInfoCardProps): JSX.Element {
  const { classes, cx } = useInfoCardStyles();
  const { keys, t } = useTranslation(translation);

  const comingSoon = (
    <div>
      <span className={classes.comingSoon}>{t(keys.comingSoon)}</span>
    </div>
  );

  const valueContent = (
    <div className={classes.value}>
      {isLoading ? (
        <Skeleton
          sx={{
            width: 40,
            bgcolor: withBackground ? 'grey.900' : undefined,
          }}
        />
      ) : (
        value
      )}
    </div>
  );

  return (
    <div
      className={cx(classes.root, {
        [classes.withBackground]: withBackground,
      })}
    >
      <Typography className={classes.title}>
        {title}

        {titleTooltip && (
          <InfoIconWithTooltip sx={{ color: 'text.secondary' }}>
            {titleTooltip}
          </InfoIconWithTooltip>
        )}
      </Typography>

      {isComingSoon ? comingSoon : valueContent}

      <Typography
        className={cx(classes.description, {
          [classes.descriptionLight]: withBackground,
        })}
      >
        {description}
      </Typography>
    </div>
  );
}
