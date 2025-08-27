import { ReactNode } from 'react';
import { Paper, Typography } from '@mui/material';

import { ReactComponent as InceptionIcon } from 'assets/icons/inception-icon.svg';
import { Spinner } from 'modules/common/components/Spinner';

import { useEmptyStateStyles } from './useEmptyStateStyles';

interface IEmptyStateProps {
  isLoading?: boolean;
  buttonSlot?: ReactNode;
  title: string;
  text?: string;
  className?: string;
}

export function EmptyState({
  isLoading,
  buttonSlot,
  title,
  text,
  className,
}: IEmptyStateProps): JSX.Element {
  const { classes, cx } = useEmptyStateStyles();

  return (
    <Paper className={cx(classes.root, className)}>
      {isLoading ? (
        <Spinner size={48} />
      ) : (
        <>
          <InceptionIcon className={classes.logo} />

          <Typography className={classes.title}>{title}</Typography>

          {text && <Typography className={classes.text}>{text}</Typography>}

          {buttonSlot && <div className={classes.buttonBox}>{buttonSlot}</div>}
        </>
      )}
    </Paper>
  );
}
