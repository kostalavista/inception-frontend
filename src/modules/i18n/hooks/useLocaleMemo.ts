/* eslint-disable react-hooks/exhaustive-deps */
import { DependencyList, useMemo } from 'react';

import { useLocale } from './useLocale';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useLocaleMemo<T = any>(
  memoFn: () => T,
  deps: DependencyList | undefined,
): T {
  const { locale } = useLocale();
  return useMemo(memoFn, [...(deps || []), locale]);
}
