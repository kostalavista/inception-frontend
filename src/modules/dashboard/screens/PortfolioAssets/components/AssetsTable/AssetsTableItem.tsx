import { Paper } from '@mui/material';

import { useAssetsTableStyles } from './useAssetsTableStyles';

interface IAssetsTableItemProps {
  tokenSlot: JSX.Element;
  actionSlot: JSX.Element;
  className?: string;
}

export function AssetsTableItem({
  tokenSlot,
  actionSlot,
  className,
}: IAssetsTableItemProps): JSX.Element {
  const { classes, cx } = useAssetsTableStyles();

  return (
    <Paper className={cx(classes.item, className)}>
      <div className={classes.itemContent}>{tokenSlot}</div>

      <div className={classes.itemActions}>{actionSlot}</div>
    </Paper>
  );
}
