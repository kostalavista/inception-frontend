import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { TInceptionToken } from 'modules/api';
import { TTokenCategory } from 'modules/common/types';

import { TSortKey, TSortOrder } from '../types';

export interface IDeFiFiltersSlice {
  filterNetworks: number[];
  filterLst: string[];
  filterLrt: TInceptionToken[];
  filterCategories: TTokenCategory[];
  filterSearch: string;
  sortKey: TSortKey;
  sortOrder: TSortOrder;
}

const initialState: IDeFiFiltersSlice = {
  filterNetworks: [],
  filterLst: [],
  filterLrt: [],
  filterCategories: [],
  filterSearch: '',
  sortKey: 'order',
  sortOrder: 'asc',
};

const sliceName = 'defiFilters';

export const defiFiltersSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    setFilterNetworks: (state, action: PayloadAction<number[]>) => ({
      ...state,
      filterNetworks: action.payload,
    }),
    setFilterLst: (state, action: PayloadAction<string[]>) => ({
      ...state,
      filterLst: action.payload,
    }),
    setFilterLrt: (state, action: PayloadAction<TInceptionToken[]>) => ({
      ...state,
      filterLrt: action.payload,
    }),
    setFilterCategories: (state, action: PayloadAction<TTokenCategory[]>) => ({
      ...state,
      filterCategories: action.payload,
    }),
    setFilterSearch: (state, action: PayloadAction<string>) => ({
      ...state,
      filterSearch: action.payload,
    }),
    setSortKey: (state, action: PayloadAction<TSortKey>) => ({
      ...state,
      sortKey: action.payload,
    }),
    setSortOrder: (state, action: PayloadAction<TSortOrder>) => ({
      ...state,
      sortOrder: action.payload,
    }),
    resetFilter: (state, action: PayloadAction<keyof IDeFiFiltersSlice>) => ({
      ...state,
      [action.payload]: initialState[action.payload],
    }),
    resetFilters: () => initialState,
  },
});

const selectSelf = (state: {
  [sliceName]: IDeFiFiltersSlice;
}): IDeFiFiltersSlice => state[sliceName];

export const selectDeFiFilters = createSelector(selectSelf, state => state);

export const {
  resetFilter,
  resetFilters,
  setFilterNetworks,
  setFilterLst,
  setFilterLrt,
  setFilterCategories,
  setFilterSearch,
  setSortKey,
  setSortOrder,
} = defiFiltersSlice.actions;
