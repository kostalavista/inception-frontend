import { PropsWithChildren, useCallback, useMemo } from 'react';

import { ChipFilterContext } from './ChipFilterContext';
import { useChipFilterStyles } from './useChipFilterStyles';

interface IChipFilterProps<T> {
  value: T[];
  onChange(value: T[]): void;
  variant?: 'horizontal' | 'vertical';
  size?: 'medium' | 'big';
  className?: string;
}

export function ChipFilter<T>({
  value,
  onChange,
  variant = 'horizontal',
  size = 'medium',
  className,
  children,
}: PropsWithChildren<IChipFilterProps<T>>): JSX.Element {
  const { classes, cx } = useChipFilterStyles({ variant, size });

  const handleChange = useCallback(
    (item: T) => {
      if (value.includes(item)) {
        const newValue = value.filter(v => v !== item);

        onChange(newValue);
      } else {
        onChange([...value, item]);
      }
    },
    [value, onChange],
  );

  const handleReset = useCallback(() => onChange([]), [onChange]);

  const ctxValue = useMemo(
    () => ({
      value,
      variant,
      size,
      handleChange,
      handleReset,
    }),
    [value, variant, size, handleChange, handleReset],
  );

  return (
    <ChipFilterContext.Provider value={ctxValue}>
      <div className={cx(classes.root, className)}>{children}</div>
    </ChipFilterContext.Provider>
  );
}
