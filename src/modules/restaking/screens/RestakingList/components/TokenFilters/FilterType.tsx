import { useDispatch, useSelector } from 'react-redux';
import { uid } from 'react-uid';
import { MenuItem, SelectChangeEvent } from '@mui/material';

import {
  ChipFilter,
  ChipFilterItem,
  ChipFilterReset,
} from 'modules/common/components/ChipFilter';
import { SelectFilter } from 'modules/common/components/SelectFilter';
import { OTokenType, TTokenType } from 'modules/common/types';
import { getTokenTypeName } from 'modules/common/utils/getTokenTypeName';
import { useTranslation } from 'modules/i18n';
import {
  selectRestakingFilters,
  setTypes,
} from 'modules/restaking/store/restakingFilters';
import { useIsMDUp } from 'modules/themes';

import { translation } from './translation';
import { useTokenFiltersStyles } from './useTokenFiltersStyles';

const types = Object.values(OTokenType);

export function FilterType(): JSX.Element {
  const { classes } = useTokenFiltersStyles();
  const { t, keys } = useTranslation(translation);
  const dispatch = useDispatch();
  const filters = useSelector(selectRestakingFilters);
  const isMdUp = useIsMDUp();

  const handleChange = (value: TTokenType[]) => dispatch(setTypes(value));

  if (isMdUp) {
    return (
      <ChipFilter value={filters.types} onChange={handleChange}>
        <ChipFilterReset label={t(keys.all)} />

        <ChipFilterItem
          label={getTokenTypeName(OTokenType.isolated)}
          value={OTokenType.isolated}
        />

        <ChipFilterItem
          label={getTokenTypeName(OTokenType.native)}
          value={OTokenType.native}
        />
      </ChipFilter>
    );
  }

  const handleSelectAll = () => handleChange(types);
  const handleReset = () => handleChange([]);
  const handleSelectChange = (e: SelectChangeEvent<TTokenType[]>) =>
    handleChange(e.target.value as TTokenType[]);

  const renderValue = (value: TTokenType[] = []) =>
    value.length ? value.join(', ') : t(keys.type);

  return (
    <SelectFilter
      multiple
      classes={{ select: classes.filterSelect }}
      className={classes.filterSelectRoot}
      renderValue={renderValue}
      value={filters.types}
      onChange={handleSelectChange}
      onReset={handleReset}
      onSelectAll={handleSelectAll}
    >
      {types.map(type => (
        <MenuItem key={uid(type)} value={type}>
          {getTokenTypeName(type)}
        </MenuItem>
      ))}
    </SelectFilter>
  );
}
