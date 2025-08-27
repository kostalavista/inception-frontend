import { ReactNode } from 'react';
import { Paper } from '@mui/material';

import { useTableStyles } from './useTableStyles';

interface ICommonTableProps {
  children: ReactNode;
}

interface IBodyCellProps extends ICommonTableProps {
  label: string;
}

export function Table({ children }: ICommonTableProps): JSX.Element {
  const { classes } = useTableStyles();

  return (
    <Paper className={classes.tableBox}>
      <table className={classes.table}>{children}</table>
    </Paper>
  );
}

function THead({ children }: ICommonTableProps): JSX.Element {
  const { classes } = useTableStyles();

  return (
    <thead className={classes.head}>
      <tr>{children}</tr>
    </thead>
  );
}

function TRow({ children }: ICommonTableProps) {
  const { classes } = useTableStyles();

  return <tr className={classes.bodyRow}>{children}</tr>;
}

function THeadCell({ children }: ICommonTableProps) {
  const { classes, cx } = useTableStyles();

  return <th className={cx(classes.cell, classes.headCell)}>{children}</th>;
}

function TBody({ children }: ICommonTableProps) {
  return <tbody>{children}</tbody>;
}

function TBodyCell({ children, label }: IBodyCellProps) {
  const { classes, cx } = useTableStyles();

  return (
    <td className={cx(classes.cell, classes.bodyCell)}>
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
