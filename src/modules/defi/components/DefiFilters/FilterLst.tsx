import { useCallback, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { uid } from 'react-uid';
import { Box, MenuItem, SelectChangeEvent } from '@mui/material';

import { TokenProfileSchema } from 'modules/airtable';
import { InferSchemaType } from 'modules/airtable/lib/types';
import { TDeFiPoolData } from 'modules/api';
import { SelectFilter } from 'modules/common/components/SelectFilter';
import { ACTION_CACHE_TIME_LONG } from 'modules/common/const';
import { useGetDeFiPoolsQuery } from 'modules/defi/actions/getDeFiPools';
import { getInceptionTokenPair } from 'modules/defi/utils/getInceptionTokenPair';
import { useTranslation } from 'modules/i18n';
import { useIsMDUp } from 'modules/themes';

import {
  resetFilter,
  selectDeFiFilters,
  setFilterLst,
} from '../../store/defiFilters';
import { PoolTokenIcon } from '../PoolTokenIcon';
import { translation } from './translation';
import { useDefiFiltersStyles } from './useDefiFiltersStyles';

export function FilterLst(): JSX.Element {
  const dispatch = useDispatch();
  const { classes } = useDefiFiltersStyles();

  const { data: pools = [] } = useGetDeFiPoolsQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
  });
  const assets = useMemo(() => getPoolsAssets(pools), [pools]);
  const { filterLst } = useSelector(selectDeFiFilters);

  const { keys, t } = useTranslation(translation);

  const handleChange = (event: SelectChangeEvent<string[]>) => {
    dispatch(setFilterLst(event.target.value as string[]));
  };

  const isMdUp = useIsMDUp();

  const renderValue = useCallback(
    (value: string[] = []) => {
      if (!value.length) return t(isMdUp ? keys.all : keys.allRestakingTokens);

      if (value.length === 1) {
        return assets.find(asset => asset.symbol === value[0])?.symbol;
      }

      return t(keys.assetsCount, { count: value.length });
    },
    [assets, t, keys, isMdUp],
  );

  const handleSelectAll = useCallback(() => {
    dispatch(setFilterLst(assets.map(asset => asset.symbol)));
  }, [dispatch, assets]);

  const handleReset = () => dispatch(resetFilter('filterLst'));

  return (
    <SelectFilter
      multiple
      classes={{ select: classes.filterSelect }}
      className={classes.filterSelectRoot}
      renderValue={renderValue}
      value={filterLst}
      onChange={handleChange}
      onReset={handleReset}
      onSelectAll={handleSelectAll}
    >
      {assets.map(asset => (
        <MenuItem key={uid(asset)} value={asset.symbol}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <PoolTokenIcon token={asset} />

            {asset.symbol}
          </Box>
        </MenuItem>
      ))}
    </SelectFilter>
  );
}

const getPoolsAssets = (pools: TDeFiPoolData[]) =>
  Array.from(
    new Set(pools.map(getInceptionTokenPair).filter(Boolean)),
  ) as InferSchemaType<typeof TokenProfileSchema>[];
