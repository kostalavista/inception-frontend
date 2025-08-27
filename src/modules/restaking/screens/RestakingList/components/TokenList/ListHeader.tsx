import { useDispatch, useSelector } from 'react-redux';
import { Box, Chip } from '@mui/material';

import { SortIcon } from 'modules/common/components/SortIcon';
import { useTranslation } from 'modules/i18n';
import {
  selectSortKey,
  selectSortOrder,
  setSortKey,
  setSortOrder,
} from 'modules/restaking/store/restakingFilters';
import { OSortKey, TSortKey } from 'modules/restaking/types';
import { useIsMDUp } from 'modules/themes';

import { SortButton } from './SortButton';
import { translation } from './translation';
import { useTokenListStyles } from './useTokenListStyles';

export function ListHeader(): JSX.Element {
  const { classes, cx } = useTokenListStyles();
  const { t, keys } = useTranslation(translation);
  const dispatch = useDispatch();

  const sortKey = useSelector(selectSortKey);
  const sortOrder = useSelector(selectSortOrder);
  const isMDUp = useIsMDUp();

  const isAsc = sortOrder === 'asc';

  const handleSort = (key: TSortKey) => {
    dispatch(setSortOrder(sortKey === key && isAsc ? 'desc' : 'asc'));
    dispatch(setSortKey(key));
  };

  if (!isMDUp)
    return (
      <Box display="flex" gap={2}>
        <Chip
          classes={{
            root: classes.sortChip,
            icon: classes.sortChipIcon,
            label: classes.sortChipLabel,
          }}
          icon={<SortIcon isUp={isAsc && sortKey === OSortKey.tvl} />}
          label={t(keys.tvl)}
          onClick={() => handleSort(OSortKey.tvl)}
        />

        <Chip
          classes={{
            root: classes.sortChip,
            icon: classes.sortChipIcon,
            label: classes.sortChipLabel,
          }}
          icon={<SortIcon isUp={isAsc && sortKey === OSortKey.apr} />}
          label={t(keys.apr)}
          onClick={() => handleSort(OSortKey.apr)}
        />
      </Box>
    );

  return (
    <div className={cx(classes.item, classes.header)}>
      <div className={classes.headerCell}>{t(keys.lrt)}</div>

      <div className={classes.headerCell}>{t(keys.lst)}</div>

      <div className={classes.headerCell}>{t(keys.protocol)}</div>

      <div className={classes.headerCell}>{t(keys.type)}</div>

      <div className={classes.headerCell}>{t(keys.network)}</div>

      <div className={classes.headerCell}>
        <span>{t(keys.tvl)}</span>

        <SortButton
          isActive={sortKey === OSortKey.tvl}
          isUp={isAsc && sortKey === OSortKey.tvl}
          onClick={() => handleSort(OSortKey.tvl)}
        />
      </div>

      <div className={classes.headerCell}>
        <Box whiteSpace="pre">{t(keys.apr)}</Box>

        <SortButton
          isActive={sortKey === OSortKey.apr}
          isUp={isAsc && sortKey === OSortKey.apr}
          onClick={() => handleSort(OSortKey.apr)}
        />
      </div>

      <div className={classes.headerCell}>{t(keys.points)}</div>
    </div>
  );
}
