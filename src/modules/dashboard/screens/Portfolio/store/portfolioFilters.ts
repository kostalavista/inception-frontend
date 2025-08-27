/* eslint-disable no-param-reassign */
import { EEthereumNetworkId } from '@ankr.com/provider';
import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { OSortKey, TSortKey, TSortOrder } from '../types';

export interface IPortfolioFiltersSlice {
  filterNetworks: EEthereumNetworkId[];
  sortKey: TSortKey;
  sortOrder: TSortOrder;
}

const initialState: IPortfolioFiltersSlice = {
  filterNetworks: [],
  sortKey: OSortKey.lrtBalance,
  sortOrder: 'asc',
};

const sliceName = 'portfolioFilters';

export const portfolioFiltersSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    resetFilter: (
      state,
      action: PayloadAction<keyof IPortfolioFiltersSlice>,
    ) => ({
      ...state,
      [action.payload]: initialState[action.payload],
    }),

    setFilterNetworks: (
      state,
      action: PayloadAction<EEthereumNetworkId[]>,
    ) => ({
      ...state,
      filterNetworks: action.payload,
    }),

    setSortKey: (state, action: PayloadAction<TSortKey>) => {
      state.sortKey = action.payload;
    },

    setSortOrder: (state, action: PayloadAction<TSortOrder>) => {
      state.sortOrder = action.payload;
    },
  },
});

const selectSelf = (state: {
  [sliceName]: IPortfolioFiltersSlice;
}): IPortfolioFiltersSlice => state[sliceName];

export const selectPortfolioFilters = createSelector(
  selectSelf,
  state => state,
);

export const selectFilterNetworks = createSelector(
  selectPortfolioFilters,
  state => state.filterNetworks,
);

export const selectSortKey = createSelector(
  selectPortfolioFilters,
  state => state.sortKey,
);

export const selectSortOrder = createSelector(
  selectPortfolioFilters,
  state => state.sortOrder,
);

export const { resetFilter, setSortKey, setSortOrder, setFilterNetworks } =
  portfolioFiltersSlice.actions;
