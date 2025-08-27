import { createContext } from 'react';

export interface IChipFilterContextValue {
  value: unknown[];
  variant: 'horizontal' | 'vertical';
  size: 'medium' | 'big';
  handleChange(value: unknown): void;
  handleReset(): void;
}

export const ChipFilterContext = createContext<
  IChipFilterContextValue | undefined
>(undefined);
