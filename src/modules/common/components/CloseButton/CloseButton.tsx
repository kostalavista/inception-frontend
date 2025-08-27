import { Link } from 'react-router-dom';
import { IconButton, IconButtonProps, SxProps } from '@mui/material';

import { ReactComponent as CloseIcon } from 'assets/icons/close-icon.svg';

import { useCloseButtonStyles } from './useCloseButtonStyles';

interface ICloseButtonProps {
  className?: string;
  /** Router link */
  link?: string;
  sx?: SxProps;
  onClick?: VoidFunction;
}

export function CloseButton({
  className,
  link,
  sx,
  onClick,
}: ICloseButtonProps): JSX.Element {
  const { classes, cx } = useCloseButtonStyles();

  const commonProps: Pick<IconButtonProps, 'sx' | 'className' | 'children'> = {
    className: cx(classes.root, className),
    sx,
    children: <CloseIcon className={classes.icon} />,
  };

  if (link) {
    return <IconButton {...commonProps} component={Link} to={link} />;
  }

  return <IconButton {...commonProps} onClick={onClick} />;
}
