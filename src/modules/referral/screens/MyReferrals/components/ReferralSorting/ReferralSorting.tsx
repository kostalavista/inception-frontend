import { useDispatch, useSelector } from 'react-redux';
import { Box, MenuItem, SelectChangeEvent } from '@mui/material';

import { Select } from 'modules/common/components/Select/Select';
import { SortButton } from 'modules/common/components/SortButton';
import { useTranslation } from 'modules/i18n';

import {
  selectReferralFilters,
  setSortKey,
  setSortOrder,
} from '../../store/referralFilters';
import { OSortKey, TSortKey } from '../../types';
import { translation } from './translation';

export function ReferralSorting(): JSX.Element {
  const dispatch = useDispatch();
  const { sortKey, sortOrder } = useSelector(selectReferralFilters);
  const { keys, t } = useTranslation(translation);

  const isAsc = sortOrder === 'asc';

  const handleSelectChange = (event: SelectChangeEvent) => {
    dispatch(setSortKey(event.target.value as TSortKey));
  };

  const handleSortButtonClick = () => {
    dispatch(setSortOrder(isAsc ? 'desc' : 'asc'));
  };

  return (
    <Box sx={{ display: 'flex', gap: 1 }}>
      <Select
        sx={{
          flexGrow: 1,
          border: '1px solid',
          borderColor: 'background.default',
        }}
        value={sortKey}
        onChange={handleSelectChange}
      >
        <MenuItem value={OSortKey.firstRegistered}>
          {t(keys.firstRegistered)}
        </MenuItem>

        <MenuItem value={OSortKey.totalPoints}>{t(keys.totalPoints)}</MenuItem>

        <MenuItem value={OSortKey.myPoints}>{t(keys.myPoints)}</MenuItem>
      </Select>

      <SortButton
        isUp={isAsc}
        sx={{ border: '1px solid', borderColor: 'background.default' }}
        onClick={handleSortButtonClick}
      />
    </Box>
  );
}
