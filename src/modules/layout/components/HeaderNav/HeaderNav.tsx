import { NavLink, NavLinkProps } from 'react-router-dom';
import { Box, BoxProps } from '@mui/material';

import { ReactComponent as EternalLinkIcon } from 'assets/icons/external-link-icon.svg';
import { getIsExternalLink } from 'modules/common/utils/getIsExternalLink';
import { useNavigationItems } from 'modules/layout/hooks/useNavigationItems';

import { useHeaderNavStyles } from './useHeaderNavStyles';

export function HeaderNav({ sx }: Pick<BoxProps, 'sx'>): JSX.Element {
  const { classes, cx } = useHeaderNavStyles();
  const navItems = useNavigationItems();

  const navLinkClassName: NavLinkProps['className'] = ({ isActive }) =>
    cx(classes.link, isActive && classes.linkActive);

  return (
    <Box className={classes.root} component="nav" sx={sx}>
      {navItems.map(({ title, link, showLinkIcon }) => {
        const isExternalLink = getIsExternalLink(link);

        return (
          <NavLink
            key={title}
            className={navLinkClassName}
            rel={isExternalLink ? 'noreferrer' : undefined}
            target={isExternalLink ? '_blank' : undefined}
            to={link}
          >
            {title}

            {showLinkIcon && <EternalLinkIcon className={classes.linkIcon} />}
          </NavLink>
        );
      })}
    </Box>
  );
}
