import { Box, Typography } from '@mui/material';
import BigNumber from 'bignumber.js';

import { ReactComponent as InceptionWhiteLogo } from 'assets/icons/inception-white-logo.svg';
import { useTranslation } from 'modules/i18n';
import { REFERRAL_SHARE_PERCENT } from 'modules/referral/const';

import { translation } from './translation';
import { useTotalRewardsStyles } from './useTotalRewardsStyles';

interface ITotalRewardsProps {
  count: BigNumber;
}

export function TotalRewards({ count }: ITotalRewardsProps): JSX.Element {
  const { classes } = useTotalRewardsStyles();
  const { t, keys } = useTranslation(translation);

  return (
    <Box className={classes.root}>
      <Typography>{t(keys.title)}</Typography>

      <Box alignItems="center" display="flex" gap={1}>
        <Typography component="div" fontWeight={500} variant="h3">
          {count
            .multipliedBy(REFERRAL_SHARE_PERCENT)
            .decimalPlaces(3)
            .toFormat()}
        </Typography>

        <InceptionWhiteLogo className={classes.icon} />
      </Box>
    </Box>
  );
}
