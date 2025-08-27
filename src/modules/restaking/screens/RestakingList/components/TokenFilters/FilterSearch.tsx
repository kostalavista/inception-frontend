import { ChangeEvent, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Input } from '@mui/material';
import { useDebouncedCallback } from 'use-debounce';

import { ReactComponent as SearchIcon } from 'assets/icons/search.svg';
import {
  selectRestakingFilters,
  setSearch,
} from 'modules/restaking/store/restakingFilters';

import { useTokenFiltersStyles } from './useTokenFiltersStyles';

const DEBOUNCE_DELAY = 300;

export function FilterSearch(): JSX.Element {
  const [text, setText] = useState('');
  const { classes } = useTokenFiltersStyles();
  const dispatch = useDispatch();
  const filters = useSelector(selectRestakingFilters);

  const updateStore = useDebouncedCallback(
    (value: string) => dispatch(setSearch(value)),
    DEBOUNCE_DELAY,
  );

  useEffect(() => {
    setText(filters.search);
  }, [filters.search]);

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
