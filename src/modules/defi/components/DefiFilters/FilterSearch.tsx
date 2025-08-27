import { ChangeEvent, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Input } from '@mui/material';
import { useDebouncedCallback } from 'use-debounce';

import { ReactComponent as SearchIcon } from 'assets/icons/search.svg';
import {
  selectDeFiFilters,
  setFilterSearch,
} from 'modules/defi/store/defiFilters';

import { useDefiFiltersStyles } from './useDefiFiltersStyles';

const DEBOUNCE_DELAY = 300;

export function FilterSearch(): JSX.Element {
  const [text, setText] = useState('');
  const { classes } = useDefiFiltersStyles();
  const dispatch = useDispatch();
  const { filterSearch } = useSelector(selectDeFiFilters);

  const updateStore = useDebouncedCallback(
    (value: string) => dispatch(setFilterSearch(value)),
    DEBOUNCE_DELAY,
  );

  useEffect(() => {
    setText(filterSearch);
  }, [filterSearch]);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
    updateStore(e.target.value);
  };

  return (
    <Input
      disableUnderline
      className={classes.searchInput}
      startAdornment={<Box component={SearchIcon} />}
      value={text}
      onChange={handleSearch}
    />
  );
}
