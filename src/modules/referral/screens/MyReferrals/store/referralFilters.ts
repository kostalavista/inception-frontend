import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { OSortKey, TSortKey, TSortOrder } from '../types';

export interface IReferralFiltersSlice {
  sortKey: TSortKey;
  sortOrder: TSortOrder;
}

const initialState: IReferralFiltersSlice = {
  sortKey: OSortKey.firstRegistered,
  sortOrder: 'desc',
};

const sliceName = 'referralFilters';

export const referralFiltersSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    resetFilters: () => initialState,

    setSortKey: (state, action: PayloadAction<TSortKey>) => ({
      ...state,
      sortKey: action.payload,
    }),
    setSortOrder: (state, action: PayloadAction<TSortOrder>) => ({
      ...state,
      sortOrder: action.payload,
    }),
  },
});

const selectSelf = (state: {
  [sliceName]: IReferralFiltersSlice;
}): IReferralFiltersSlice => state[sliceName];

export const selectReferralFilters = createSelector(selectSelf, state => state);

export const { resetFilters, setSortKey, setSortOrder } =
  referralFiltersSlice.actions;
