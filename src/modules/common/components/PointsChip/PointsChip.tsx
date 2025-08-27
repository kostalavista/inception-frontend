import { ReactElement, ReactNode } from 'react';
import { Chip } from '@mui/material';

import { ReactComponent as InceptionBlackLogo } from 'assets/icons/inception-black-logo.svg';
import { ReactComponent as InceptionWhiteLogo } from 'assets/icons/inception-white-logo.svg';

import { useTotemsChipStyles } from './useTotemsChipStyles';

interface IPointsChipProps {
  boost?: boolean;
  total?: ReactNode;
  isWhite?: boolean;
  avatar?: ReactElement;
}

export function PointsChip({
  boost,
  total,
  isWhite,
  avatar,
}: IPointsChipProps): JSX.Element {
  const { classes, cx } = useTotemsChipStyles();

  const inceptionLogo = isWhite ? (
    <InceptionBlackLogo className={classes.icon} />
  ) : (
    <InceptionWhiteLogo className={classes.icon} />
  );

  return (
    <Chip
      avatar={avatar ?? inceptionLogo}
      classes={{
        root: cx(classes.root, {
          [classes.boosted]: !!boost && !isWhite,
          [classes.white]: isWhite,
        }),
        label: classes.label,
      }}
      label={total}
    />
  );
}
