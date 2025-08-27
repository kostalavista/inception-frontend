import { useCallback, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { uid } from 'react-uid';
import { Box, MenuItem, SelectChangeEvent } from '@mui/material';

import { TDeFiPoolData, TInceptionToken } from 'modules/api';
import { SelectFilter } from 'modules/common/components/SelectFilter';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import { ACTION_CACHE_TIME_LONG } from 'modules/common/const';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { useGetDeFiPoolsQuery } from 'modules/defi/actions/getDeFiPools';
import { useTranslation } from 'modules/i18n';
import { useIsMDUp } from 'modules/themes';

import {
  resetFilter,
  selectDeFiFilters,
  setFilterLrt,
} from '../../store/defiFilters';
import { translation } from './translation';
import { useDefiFiltersStyles } from './useDefiFiltersStyles';

export function FilterLrt(): JSX.Element {
  const dispatch = useDispatch();
  const { classes } = useDefiFiltersStyles();

  const { data: pools = [] } = useGetDeFiPoolsQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
  });
  const assets = useMemo(() => getPoolsAssets(pools), [pools]);
  const { filterLrt: filterAssets } = useSelector(selectDeFiFilters);

  const { keys, t } = useTranslation(translation);

  const isMdUp = useIsMDUp();

  const handleChange = (event: SelectChangeEvent<TInceptionToken[]>) => {
    dispatch(setFilterLrt(event.target.value as TInceptionToken[]));
  };

  const renderValue = useCallback(
    (value: string[] = []) => {
      if (!value.length) return t(isMdUp ? keys.all : keys.allLrt);

      if (value.length === 1) {
        return assets.find(asset => asset === value[0]);
      }

      return t(keys.assetsCount, { count: value.length });
    },
    [assets, t, keys, isMdUp],
  );

  const handleSelectAll = useCallback(() => {
    dispatch(setFilterLrt(assets));
  }, [dispatch, assets]);

  const handleReset = () => dispatch(resetFilter('filterLrt'));

  return (
    <SelectFilter<TInceptionToken[]>
      multiple
      classes={{ select: classes.filterSelect }}
      className={classes.filterSelectRoot}
      renderValue={renderValue}
      value={filterAssets}
      onChange={handleChange}
      onReset={handleReset}
      onSelectAll={handleSelectAll}
    >
      {assets.map(asset => (
        <MenuItem key={uid(asset)} value={asset}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <TokenIcon token={asset} />

            {getTokenNameById(asset)}
          </Box>
        </MenuItem>
      ))}
    </SelectFilter>
  );
}

const getPoolsAssets = (pools: TDeFiPoolData[]) =>
  Array.from(
    new Set(
      pools
        .map(pool => {
          const token = pool.tokensAggregated.find(token =>
            token.symbol.startsWith('in'),
          );

          return token?.symbol;
        })
        .filter(Boolean),
    ),
  ) as TInceptionToken[];
