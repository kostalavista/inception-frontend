import { useDispatch, useSelector } from 'react-redux';
import { uid } from 'react-uid';
import { Box, MenuItem, SelectChangeEvent } from '@mui/material';

import { OTokenToRestake, TTokenToRestake } from 'modules/api';
import { SelectFilter } from 'modules/common/components/SelectFilter';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import { availableTokens } from 'modules/common/featureConfig';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { useTranslation } from 'modules/i18n';
import {
  selectRestakingFilters,
  setRestakingTokens,
} from 'modules/restaking/store/restakingFilters';
import { useIsMDUp } from 'modules/themes';

import { translation } from './translation';
import { useTokenFiltersStyles } from './useTokenFiltersStyles';

const tokens = Object.values(OTokenToRestake).filter(
  token => availableTokens[token],
);

export function FilterToken(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes } = useTokenFiltersStyles();

  const dispatch = useDispatch();
  const filters = useSelector(selectRestakingFilters);
  const isMdUp = useIsMDUp();

  const handleChange = (e: SelectChangeEvent<TTokenToRestake[]>) => {
    dispatch(setRestakingTokens(e.target.value as TTokenToRestake[]));
  };

  const handleSelectAll = () => dispatch(setRestakingTokens(tokens));

  const handleReset = () => dispatch(setRestakingTokens([]));

  const renderValue = (value: TTokenToRestake[] = []) => {
    if (!value.length) return t(isMdUp ? keys.all : keys.restakingToken);

    if (value.length === 1) {
      const [token] = value;

      return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <TokenIcon sx={{ width: 24, height: 24 }} token={token} />

          {getTokenNameById(token)}
        </Box>
      );
    }

    return t(keys.tokensCount, { count: value.length });
  };

  return (
    <SelectFilter<TTokenToRestake[]>
      multiple
      classes={{ select: classes.filterSelect }}
      className={classes.filterSelectRoot}
      renderValue={renderValue}
      value={filters.restakingTokens}
      onChange={handleChange}
      onReset={handleReset}
      onSelectAll={handleSelectAll}
    >
      {tokens.map(token => (
        <MenuItem key={uid(token)} value={token}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <TokenIcon sx={{ width: 24, height: 24 }} token={token} />

            {getTokenNameById(token)}
          </Box>
        </MenuItem>
      ))}
    </SelectFilter>
  );
}
