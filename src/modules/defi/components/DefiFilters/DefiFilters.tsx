import { useDispatch } from 'react-redux';
import { Button, Typography } from '@mui/material';

import { ReactComponent as CloseIcon } from 'assets/icons/close-icon.svg';
import { resetFilters } from 'modules/defi/store/defiFilters';
import { useTranslation } from 'modules/i18n';

import { FilterCategory } from './FilterCategory';
import { FilterLrt } from './FilterLrt';
import { FilterLst } from './FilterLst';
import { FilterNetworks } from './FilterNetworks';
import { FilterSearch } from './FilterSearch';
import { translation } from './translation';
import { useDefiFiltersStyles } from './useDefiFiltersStyles';

export function DefiFilters(): JSX.Element {
  const { classes, cx } = useDefiFiltersStyles();
  const { t, keys } = useTranslation(translation);

  const dispatch = useDispatch();

  const handleClearAll = () => dispatch(resetFilters());

  return (
    <div>
      <div className={classes.filters}>
        <div className={cx(classes.filterBox, classes.filterBoxFull)}>
          <Typography className={classes.filterLabel}>
            {t(keys.category)}
          </Typography>

          <FilterCategory />
        </div>

        <div className={classes.filterBox}>
          <Typography className={classes.filterLabel}>{t(keys.lrt)}</Typography>

          <FilterLrt />
        </div>

        <div className={classes.filterBox}>
          <Typography className={classes.filterLabel}>
            {t(keys.restakingToken)}
          </Typography>

          <FilterLst />
        </div>

        <div className={classes.filterBox}>
          <Typography className={classes.filterLabel}>
            {t(keys.chain)}
          </Typography>

          <FilterNetworks />
        </div>
      </div>

      <div className={classes.controlBox}>
        <Button
          className={classes.clearAll}
          variant="text"
          onClick={handleClearAll}
        >
          <span>{t(keys.clearAll)}</span>

          <CloseIcon className={classes.clearAllIcon} />
        </Button>

        <FilterSearch />
      </div>
    </div>
  );
}
