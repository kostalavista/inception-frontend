import { useDispatch, useSelector } from 'react-redux';
import { Box, Chip } from '@mui/material';

import { SortIcon } from 'modules/common/components/SortIcon';
import { featureConfig } from 'modules/common/featureConfig';
import {
  selectDeFiFilters,
  setSortKey,
  setSortOrder,
} from 'modules/defi/store/defiFilters';
import { TSortKey } from 'modules/defi/types';
import { useTranslation } from 'modules/i18n';
import { useIsMDUp } from 'modules/themes';

import { SortButton } from './SortButton';
import { translation } from './translation';
import { useDefiListStyles } from './useDefiListStyles';

export function ListHeader(): JSX.Element {
  const { classes, cx } = useDefiListStyles();
  const { t, keys } = useTranslation(translation);
  const dispatch = useDispatch();

  const { sortKey, sortOrder } = useSelector(selectDeFiFilters);

  const isMDUp = useIsMDUp();

  const isAsc = sortOrder === 'asc';

  const handleSort = (key: TSortKey) => {
    dispatch(setSortOrder(sortKey === key && isAsc ? 'desc' : 'asc'));
    dispatch(setSortKey(key));
  };

  if (!isMDUp && featureConfig.isDeFiStatEnabled)
    return (
      <Box display="flex" gap={2}>
        <Chip
          classes={{
            root: classes.sortChip,
            icon: classes.sortChipIcon,
            label: classes.sortChipLabel,
          }}
          icon={<SortIcon isUp={isAsc && sortKey === 'tvl'} />}
          label={t(keys.tvl)}
          onClick={() => handleSort('tvl')}
        />

        <Chip
          classes={{
            root: classes.sortChip,
            icon: classes.sortChipIcon,
            label: classes.sortChipLabel,
          }}
          icon={<SortIcon isUp={isAsc && sortKey === 'apr'} />}
          label={t(keys.apr)}
          onClick={() => handleSort('apr')}
        />
      </Box>
    );

  return (
    <div
      className={cx(classes.item, classes.header, {
        [classes.itemWithStat]: featureConfig.isDeFiStatEnabled,
      })}
    >
      <div className={classes.headerCell}>{t(keys.pool)}</div>

      <div className={classes.headerCell}>{t(keys.protocol)}</div>

      <div className={classes.headerCell}>{t(keys.lrt)}</div>

      <div className={classes.headerCell}>{t(keys.lst)}</div>

      <div className={classes.headerCell}>{t(keys.type)}</div>

      <div className={classes.headerCell}>{t(keys.network)}</div>

      {featureConfig.isDeFiStatEnabled && (
        <>
          <div className={classes.headerCell}>
            <span>{t(keys.tvl)}</span>

            <SortButton
              isActive={sortKey === 'tvl'}
              isUp={isAsc && sortKey === 'tvl'}
              onClick={() => handleSort('tvl')}
            />
          </div>

          <div className={classes.headerCell}>
            <Box whiteSpace="pre">{t(keys.apr)}</Box>

            <SortButton
              isActive={sortKey === 'apr'}
              isUp={isAsc && sortKey === 'apr'}
              onClick={() => handleSort('apr')}
            />
          </div>
        </>
      )}

      <div className={classes.headerCell}>{t(keys.points)}</div>
    </div>
  );
}
