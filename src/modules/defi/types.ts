import BigNumber from 'bignumber.js';

import { TDeFiPoolData } from 'modules/api';

export interface IPoolsGroup {
  protocol: {
    name: string;
    logo: string;
    type: string;
  };
  tvl: BigNumber;
  minApr: BigNumber;
  maxApr: BigNumber;
  order: number;
  items: TDeFiPoolData[];
}

export type TSortKey = 'tvl' | 'apr' | 'order';
export type TSortOrder = 'asc' | 'desc';
