import { EEthereumNetworkId } from '@ankr.com/provider';
import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { TTokenToRestake } from 'modules/api';
import {
  TTokenCategory,
  TTokenProtocol,
  TTokenType,
} from 'modules/common/types';

import { OSortKey, TSortKey, TSortOrder } from '../types';

export interface IRestakingFiltersSlice {
  networks: EEthereumNetworkId[];
  protocols: TTokenProtocol[];
  types: TTokenType[];
  categories: TTokenCategory[];
  restakingTokens: TTokenToRestake[];
  search: string;
  sortKey: TSortKey;
  sortOrder: TSortOrder;
}

const initialState: IRestakingFiltersSlice = {
  networks: [],
  protocols: [],
  types: [],
  categories: [],
  restakingTokens: [],
  search: '',
  sortKey: OSortKey.tvl,
  sortOrder: 'desc',
};

const sliceName = 'restakingFilters';

export const restackingFiltersSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    resetFilters: () => initialState,

    setNetworks: (state, action: PayloadAction<EEthereumNetworkId[]>) => ({
      ...state,
      networks: action.payload,
    }),

    setProtocols: (state, action: PayloadAction<TTokenProtocol[]>) => ({
      ...state,
      protocols: action.payload,
    }),

    setTypes: (state, action: PayloadAction<TTokenType[]>) => ({
      ...state,
      types: action.payload,
    }),

    setCategories: (state, action: PayloadAction<TTokenCategory[]>) => ({
      ...state,
      categories: action.payload,
    }),

    setRestakingTokens: (state, action: PayloadAction<TTokenToRestake[]>) => ({
      ...state,
      restakingTokens: action.payload,
    }),

    setSearch: (state, action: PayloadAction<string>) => ({
      ...state,
      search: action.payload,
    }),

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
  [sliceName]: IRestakingFiltersSlice;
}): IRestakingFiltersSlice => state[sliceName];

export const selectRestakingFilters = createSelector(
  selectSelf,
  state => state,
);

export const selectSortKey = createSelector(
  selectRestakingFilters,
  state => state.sortKey,
);

export const selectSortOrder = createSelector(
  selectRestakingFilters,
  state => state.sortOrder,
);

export const {
  resetFilters,
  setNetworks,
  setProtocols,
  setCategories,
  setTypes,
  setRestakingTokens,
  setSearch,
  setSortKey,
  setSortOrder,
} = restackingFiltersSlice.actions;
