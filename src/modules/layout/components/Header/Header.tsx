import { ReactNode } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Button as MuiButton, Container, Drawer } from '@mui/material';

import { useTranslation } from 'modules/i18n';
import { restakingRouteConfig } from 'modules/restaking';

import { ReactComponent as LogoIcon } from '../../assets/logo.svg';
import { HeaderMobileNav } from '../HeaderMobileNav';
import { HeaderNav } from '../HeaderNav/HeaderNav';
import { MenuBtn } from '../MenuBtn';
import { ToggleColorModeBtn } from '../ToggleColorModeBtn';
import { translation } from './translation';
import { useHeaderStyles } from './useHeaderStyles';
import { useMobileMenu } from './useMobileMenu';

interface IHeaderProps {
  connectSlot?: ReactNode;
  isWalletConnected?: boolean;
  walletIconSlot?: ReactNode;
}

export function Header({
  connectSlot,
  isWalletConnected,
  walletIconSlot,
}: IHeaderProps): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes, cx } = useHeaderStyles();
  const { isMobileMenuOpen, toggleMobileMenu } = useMobileMenu();
  const homePath = restakingRouteConfig.restaking.generatePath();

  return (
    <header className={classes.root}>
      <Container className={classes.container} maxWidth={false}>
        <MuiButton
          className={classes.logoBtn}
          component={RouterLink}
          title={t(keys.logoTitle)}
          to={homePath}
          variant="text"
        >
          <LogoIcon className={classes.logoIcon} />
        </MuiButton>

        <HeaderNav sx={{ display: { xs: 'none', lg: 'flex' } }} />

        <div
          className={cx(
            classes.actions,
            isWalletConnected && classes.actionsWithWallet,
          )}
        >
          <ToggleColorModeBtn />

          {connectSlot && (
            <div className={classes.connectSlot}>{connectSlot}</div>
          )}

          <MenuBtn
            className={cx(
              classes.toggle,
              isWalletConnected && classes.toggleWithWallet,
            )}
            walletIconSlot={walletIconSlot}
            onClick={toggleMobileMenu}
          />
        </div>
      </Container>

      <Drawer anchor="right" open={isMobileMenuOpen} onClose={toggleMobileMenu}>
        <HeaderMobileNav
          connectSlot={connectSlot}
          onCloseClick={toggleMobileMenu}
        />
      </Drawer>
    </header>
  );
}
