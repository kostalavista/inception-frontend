import { useDispatch } from 'react-redux';
import { Button, Typography } from '@mui/material';

import { ReactComponent as CloseIcon } from 'assets/icons/close-icon.svg';
import { useTranslation } from 'modules/i18n';
import { resetFilters } from 'modules/restaking/store/restakingFilters';

import { FilterCategory } from './FilterCategory';
import { FilterNetwork } from './FilterNetwork';
import { FilterSearch } from './FilterSearch';
import { FilterToken } from './FilterToken';
import { FilterType } from './FilterType';
import { translation } from './translation';
import { useTokenFiltersStyles } from './useTokenFiltersStyles';

export function TokenFilters(): JSX.Element {
  const { classes } = useTokenFiltersStyles();
  const { t, keys } = useTranslation(translation);

  const dispatch = useDispatch();

  const handleClearAll = () => dispatch(resetFilters());

  return (
    <div>
      <div className={classes.filters}>
        <div className={classes.filterBox}>
          <Typography className={classes.filterLabel}>
            {t(keys.category)}
          </Typography>

          <FilterCategory />
        </div>

        <div className={classes.filterBox}>
          <Typography className={classes.filterLabel}>
            {t(keys.type)}
          </Typography>

          <FilterType />
        </div>

        <div className={classes.filterBox}>
          <Typography className={classes.filterLabel}>
            {t(keys.restakingToken)}
          </Typography>

          <FilterToken />
        </div>

        <div className={classes.filterBox}>
          <Typography className={classes.filterLabel}>
            {t(keys.chain)}
          </Typography>

          <FilterNetwork />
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
