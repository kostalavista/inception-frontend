import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ButtonBase } from '@mui/material';

import { useTabsStyles } from './useTabsStyles';

interface ITabProps {
  isActive?: boolean;
  href: string;
  children: ReactNode;
  count?: number;
}

export function Tab({
  isActive,
  href,
  children,
  count,
}: ITabProps): JSX.Element {
  const { classes, cx } = useTabsStyles();

  return (
    <ButtonBase
      className={cx(classes.tab, isActive && classes.tabActive)}
      component={Link}
      to={href}
    >
      {children}

      {!!count && <span className={classes.tabCount}>{count}</span>}
    </ButtonBase>
  );
}
