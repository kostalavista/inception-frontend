import { IRestakeSlice } from 'modules/restaking/store/restake';

export const OSortKey = {
  tvl: 'tvl',
  apr: 'apr',
} as const;

export type TSortKey = (typeof OSortKey)[keyof typeof OSortKey];
export type TSortOrder = 'asc' | 'desc';

export type RestakeFormValues = IRestakeSlice;
