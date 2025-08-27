import { ReactNode } from 'react';
import { ButtonBase, ButtonBaseProps } from '@mui/material';

import { ReactComponent as MenuIcon } from './assets/menu.svg';
import { useMenuBtnStyles } from './useMenuBtnStyles';

interface IMenuBtnProps extends ButtonBaseProps {
  walletIconSlot?: ReactNode;
}

export function MenuBtn({
  walletIconSlot,
  className,
  ...props
}: IMenuBtnProps): JSX.Element {
  const { classes, cx } = useMenuBtnStyles();
  const withWalletIcon = Boolean(walletIconSlot);

  return (
    <ButtonBase
      {...props}
      className={cx(classes.root, withWalletIcon && classes.active, className)}
    >
      {withWalletIcon && (
        <span className={classes.walletIcon}>{walletIconSlot}</span>
      )}

      <MenuIcon className={classes.icon} />
    </ButtonBase>
  );
}
