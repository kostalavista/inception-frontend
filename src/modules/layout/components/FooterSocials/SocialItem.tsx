import { cloneElement } from 'react';
import { Button } from '@mui/material';

import { useSocialsStyles } from './useSocialsStyles';

export interface ISocialItem {
  title: string;
  icon: JSX.Element;
  href: string;
}

export function SocialItem({ title, icon, href }: ISocialItem): JSX.Element {
  const { classes } = useSocialsStyles();

  return (
    <Button
      key={title}
      className={classes.link}
      component="a"
      data-testid={title}
      href={href}
      rel="noopener noreferrer"
      target="_blank"
      title={title}
      variant="text"
    >
      {cloneElement(icon, {
        className: classes.icon,
      })}
    </Button>
  );
}
