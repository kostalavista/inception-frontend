import { ReactNode } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Link as MuiLink, SxProps } from '@mui/material';

interface ILinkProps {
  /** The URL you want to link to */
  to?: string;
  /** The external URL you want to link to */
  href?: string;
  children?: ReactNode;
  sx?: SxProps;
  className?: string;
}

/**
 * This is a combination of [Router's Link](https://reactrouter.com/)
 * and [MUI's Link](https://mui.com/material-ui/react-link/).
 */
export function Link({ href, to, ...restProps }: ILinkProps): JSX.Element {
  if (to) {
    return <MuiLink {...restProps} component={RouterLink} to={to} />;
  }

  return (
    <MuiLink {...restProps} href={href} rel="noreferrer" target="_blank" />
  );
}
