import { PropsWithChildren, ReactNode } from 'react';
import { Box } from '@mui/material';

import { SortIcon } from 'modules/common/components/SortIcon';

import { useTableStyles } from './useTableStyles';

interface ICommonTableProps {
  children: ReactNode;
}

interface IRowProps extends ICommonTableProps {
  bodyRow?: boolean;
}

interface IBodyCellProps extends ICommonTableProps {
  label: ReactNode;
}

interface ISortLabelProps {
  active?: boolean;
  direction: 'asc' | 'desc';
  onClick: () => void;
}

export function Table({ children }: ICommonTableProps): JSX.Element {
  const { classes } = useTableStyles();

  return (
    <div className={classes.root}>
      <table className={classes.table}>{children}</table>
    </div>
  );
}

function THead({ children }: ICommonTableProps): JSX.Element {
  const { classes } = useTableStyles();

  return <thead className={classes.head}>{children}</thead>;
}

function TRow({ children, bodyRow }: IRowProps) {
  const { classes, cx } = useTableStyles();

  return (
    <tr className={cx(classes.row, bodyRow && classes.bodyRow)}>{children}</tr>
  );
}

function THeadCell({ children }: ICommonTableProps) {
  const { classes, cx } = useTableStyles();

  return <th className={cx(classes.headCell)}>{children}</th>;
}

function TSortLabel({
  children,
  active,
  direction,
  onClick,
}: PropsWithChildren<ISortLabelProps>) {
  const { classes, cx } = useTableStyles();

  return (
    <Box
      className={cx(classes.sortLabel, { [classes.sortLabelActive]: active })}
      onClick={onClick}
    >
      {children}

      <SortIcon className={classes.sortIcon} isUp={direction === 'asc'} />
    </Box>
  );
}

function TBody({ children }: ICommonTableProps) {
  const { classes } = useTableStyles();

  return <tbody className={classes.body}>{children}</tbody>;
}

function TBodyCell({ children, label }: IBodyCellProps) {
  const { classes, cx } = useTableStyles();

  return (
    <td className={cx(classes.bodyCell)}>
      {label && <span className={classes.bodyCellLabel}>{label}</span>}

      {children}
    </td>
  );
}

Table.THead = THead;
Table.THeadCell = THeadCell;
Table.TRow = TRow;
Table.TBody = TBody;
Table.TBodyCell = TBodyCell;
Table.TSortLabel = TSortLabel;
