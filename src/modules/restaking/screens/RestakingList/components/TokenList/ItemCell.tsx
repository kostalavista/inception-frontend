import { PropsWithChildren, ReactNode } from 'react';

import { useTokenListStyles } from './useTokenListStyles';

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
  const { classes, cx } = useTokenListStyles();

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
