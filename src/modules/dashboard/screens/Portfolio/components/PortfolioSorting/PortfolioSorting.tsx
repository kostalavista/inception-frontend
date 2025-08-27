import { useDispatch, useSelector } from 'react-redux';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { Box, MenuItem, SelectChangeEvent } from '@mui/material';

import { Select } from 'modules/common/components/Select/Select';
import { SelectNetworkFilter } from 'modules/common/components/SelectNetworkFilter';
import { SortButton } from 'modules/common/components/SortButton';
import { useRestakedBalances } from 'modules/common/hooks/useRestakedBalances';
import { getIsBalancePositive } from 'modules/dashboard/utils/getIsBalancePositive';
import { useTranslation } from 'modules/i18n';

import {
  resetFilter,
  selectPortfolioFilters,
  setFilterNetworks,
  setSortKey,
  setSortOrder,
} from '../../store/portfolioFilters';
import { OSortKey, TSortKey } from '../../types';
import { translation } from './translation';

export function PortfolioSorting(): JSX.Element {
  const dispatch = useDispatch();
  const { sortKey, sortOrder, filterNetworks } = useSelector(
    selectPortfolioFilters,
  );
  const { keys, t } = useTranslation(translation);

  const { isLoading: isBalancesLoading, ...balances } = useRestakedBalances();

  const chains = Array.from(
    new Set(
      Object.values(balances)
        .filter(balance =>
          Object.values(balance).some(value => getIsBalancePositive(value)),
        )
        .flatMap(value => Object.keys(value))
        .map(Number) as EEthereumNetworkId[],
    ),
  );

  const isAsc = sortOrder === 'asc';

  const handleSelectChange = (event: SelectChangeEvent) => {
    dispatch(setSortKey(event.target.value as TSortKey));
  };

  const handleSortButtonClick = () => {
    dispatch(setSortOrder(isAsc ? 'desc' : 'asc'));
  };

  const handleNetworkSelectChange = (event: SelectChangeEvent<number[]>) => {
    const { value } = event.target;

    if (Array.isArray(value)) {
      dispatch(setFilterNetworks(value));
    }
  };

  const handleNetworkSelectAll = () => dispatch(setFilterNetworks(chains));

  const handleNetworkReset = () => dispatch(resetFilter('filterNetworks'));

  return (
    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
      <Box width={{ xs: '100%', md: 'auto' }}>
        <SelectNetworkFilter
          chains={chains}
          isLoading={isBalancesLoading}
          value={filterNetworks}
          onChange={handleNetworkSelectChange}
          onReset={handleNetworkReset}
          onSelectAll={handleNetworkSelectAll}
        />
      </Box>

      <Select
        sx={{ flexGrow: 1 }}
        value={sortKey}
        onChange={handleSelectChange}
      >
        <MenuItem value={OSortKey.lrtBalance}>{t(keys.lrtBalance)}</MenuItem>

        <MenuItem value={OSortKey.lrtApr}>{t(keys.lrtApr)}</MenuItem>
      </Select>

      <SortButton isUp={isAsc} onClick={handleSortButtonClick} />
    </Box>
  );
}
