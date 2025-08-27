import { ThemeProvider, Typography } from '@mui/material';

import { DECIMAL_PLACES_USD } from 'modules/common/const';
import { useTVL } from 'modules/common/hooks/useTVL';
import { useTranslation } from 'modules/i18n';
import { darkTheme } from 'modules/themes/darkTheme';

import { FeaturedCardSkeleton } from '../FeaturedCardSkeleton';
import { FeaturedCardTitle } from '../FeaturedCardTitle';
import { ReactComponent as TvlIcon } from './assets/tvl.svg';
import { translation } from './translation';
import { useTvlCardStyles } from './useTvlCardStyles';

export function TvlCard(): JSX.Element {
  const { classes } = useTvlCardStyles();
  const { keys, t } = useTranslation(translation);
  const { tvlUSD, isLoading } = useTVL();

  const tvlText = t('unit.usd-value', {
    value: tvlUSD.decimalPlaces(DECIMAL_PLACES_USD).toFormat(),
  });

  if (isLoading) {
    return <FeaturedCardSkeleton />;
  }

  return (
    <ThemeProvider theme={darkTheme}>
      <div className={classes.root}>
        <FeaturedCardTitle icon={<TvlIcon />} label={t(keys.title)} />

        <div className={classes.value}>{tvlText}</div>

        <Typography className={classes.description}>
          {t(keys.description)}
        </Typography>
      </div>
    </ThemeProvider>
  );
}
