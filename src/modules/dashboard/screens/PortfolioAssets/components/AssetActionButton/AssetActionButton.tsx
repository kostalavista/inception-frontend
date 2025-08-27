import { PropsWithChildren } from 'react';
import { Link } from 'react-router-dom';
import { Button, ButtonProps } from '@mui/material';

interface IAssetActionButtonProps {
  to: string;
  color: ButtonProps['color'];
}

export function AssetActionButton({
  to,
  children,
  color,
}: PropsWithChildren<IAssetActionButtonProps>): JSX.Element {
  return (
    <Button
      fullWidth
      color={color}
      component={Link}
      sx={{
        fontSize: theme => theme.typography.pxToRem(18),
      }}
      to={to}
      variant="contained"
    >
      {children}
    </Button>
  );
}
