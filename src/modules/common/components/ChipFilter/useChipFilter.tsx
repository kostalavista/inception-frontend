import { useContext } from 'react';

import {
  ChipFilterContext,
  IChipFilterContextValue,
} from './ChipFilterContext';

export function useChipFilter(): IChipFilterContextValue {
  const ctx = useContext(ChipFilterContext);

  if (!ctx) {
    throw new Error();
  }

  return ctx;
}
