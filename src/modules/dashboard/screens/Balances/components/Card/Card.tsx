import { Paper, PaperProps, Typography } from '@mui/material';

import { InfoIconWithTooltip } from 'modules/common/components/InfoIconWithTooltip';

import { useCardStyles } from './useCardStyles';

interface ICardProps extends PaperProps {
  title?: string;
  titleTooltip?: string;
}

export function Card({
  title,
  titleTooltip,
  children,
  className,
  ...restProps
}: ICardProps): JSX.Element {
  const { classes, cx } = useCardStyles();
  return (
    <Paper className={cx(classes.root, className)} {...restProps}>
      {title && (
        <Typography className={classes.title}>
          <span>{title}</span>

          {titleTooltip && (
            <InfoIconWithTooltip>{titleTooltip}</InfoIconWithTooltip>
          )}
        </Typography>
      )}

      {children}
    </Paper>
  );
}
