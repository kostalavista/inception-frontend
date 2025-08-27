import { ReactNode } from 'react';

import { useLayoutStyles } from './useLayoutStyles';

export interface ILayoutProps {
  children?: ReactNode;
  headerSlot?: ReactNode;
  footerSlot?: ReactNode;
}

export function Layout({
  children,
  headerSlot,
  footerSlot,
}: ILayoutProps): JSX.Element {
  const { classes } = useLayoutStyles();

  return (
    <div className={classes.root}>
      {headerSlot}

      <main className={classes.main}>{children}</main>

      {footerSlot}
    </div>
  );
}
