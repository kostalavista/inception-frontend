import { ReactNode } from 'react';
import { Link as MuiLink, Typography } from '@mui/material';

import { useShareLinksStyles } from './useShareLinksStyles';

interface ILinkProps {
  icon: ReactNode;
  href: string;
  text: string;
}

export function Link({ text, icon, href }: ILinkProps): JSX.Element {
  const { classes } = useShareLinksStyles();

  return (
    <MuiLink
      className={classes.link}
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      {icon}

      <Typography fontWeight={500} variant="body2">
        {text}
      </Typography>
    </MuiLink>
  );
}
