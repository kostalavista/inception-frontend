import { PropsWithChildren, ReactNode } from 'react';

import { useDefiListStyles } from './useDefiListStyles';

interface IItemCellProps {
  label?: ReactNode;
  isCenter?: boolean;
  className?: string;
}

export function ItemCell({
  label,
  isCenter,
  children,
  className,
}: PropsWithChildren<IItemCellProps>): JSX.Element {
  const { classes, cx } = useDefiListStyles();

  return (
    <div
      className={cx(classes.itemCell, className, {
        [classes.itemCellCenter]: isCenter,
      })}
    >
      <div className={classes.itemCellLabel}>{label}</div>

      {children}
    </div>
  );
}
