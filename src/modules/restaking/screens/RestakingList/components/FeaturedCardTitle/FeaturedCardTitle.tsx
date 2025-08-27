import { ReactElement, ReactNode } from 'react';
import { Chip } from '@mui/material';

import { useFeaturedCardTitleStyles } from './useFeaturedCardTitleStyles';

interface IFeaturedCardTitleProps {
  label: ReactNode;
  icon: ReactElement;
}

export function FeaturedCardTitle({
  label,
  icon,
}: IFeaturedCardTitleProps): JSX.Element {
  const { classes } = useFeaturedCardTitleStyles();

  return <Chip className={classes.root} icon={icon} label={label} />;
}
