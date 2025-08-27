import { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';

import { ReactComponent as EternalLinkIcon } from 'assets/icons/external-link-icon.svg';
import { CloseButton } from 'modules/common/components/CloseButton';
import { getIsExternalLink } from 'modules/common/utils/getIsExternalLink';
import { useNavigationItems } from 'modules/layout/hooks/useNavigationItems';
import { INavLinkClassNameProps } from 'modules/layout/types';

import { ReactComponent as LogoIcon } from '../../assets/logo.svg';
import { useHeaderMobileNavStyles } from './useHeaderMobileNavStyles';

interface IHeaderMobileNavProps {
  connectSlot?: ReactNode;
  onCloseClick?: () => void;
}

export function HeaderMobileNav({
  connectSlot,
  onCloseClick,
}: IHeaderMobileNavProps): JSX.Element {
  const { classes, cx } = useHeaderMobileNavStyles();
  const navItems = useNavigationItems();

  const navLinkClassName = ({ isActive }: INavLinkClassNameProps) =>
    cx(classes.link, isActive && classes.linkActive);

  return (
    <div className={classes.root}>
      <div className={classes.header}>
        <LogoIcon className={classes.logo} />

        <CloseButton className={classes.closeBtn} onClick={onCloseClick} />
      </div>

      <ul className={classes.list}>
        {navItems.map(({ title, link, showLinkIcon }, i) => {
          const isExternalLink = getIsExternalLink(link);

          return (
            <li
              key={title}
              className={classes.item}
              style={{ animationDelay: `${300 + 50 * i}ms` }}
            >
              <NavLink
                className={navLinkClassName}
                rel={isExternalLink ? 'noreferrer' : undefined}
                target={isExternalLink ? '_blank' : undefined}
                to={link}
              >
                {title}

                {showLinkIcon && (
                  <EternalLinkIcon className={classes.linkIcon} />
                )}
              </NavLink>
            </li>
          );
        })}
      </ul>

      {connectSlot && <div className={classes.connectSlot}>{connectSlot}</div>}
    </div>
  );
}
