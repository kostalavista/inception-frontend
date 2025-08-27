import { Box, SxProps } from '@mui/material';

import { TokenProfileSchema } from 'modules/airtable';
import { InferSchemaType } from 'modules/airtable/lib/types';
import { OInceptionToken, TInceptionToken } from 'modules/api';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import { Tooltip } from 'modules/common/components/Tooltip';

import { usePoolTokenIconStyles } from './usePoolTokenIconStyles';

interface IWithClassName {
  className?: string;
}

interface IPoolTokenIconProps extends IWithClassName {
  token: InferSchemaType<typeof TokenProfileSchema>;
  sx?: SxProps;
}

export function PoolTokenIcon({
  token,
  sx,
  className,
}: IPoolTokenIconProps): JSX.Element {
  const { classes, cx } = usePoolTokenIconStyles();

  if (token.symbol in OInceptionToken) {
    return (
      <Tooltip title={token.symbol} variant="outlined">
        <Box className={classes.root} sx={{ display: 'flex' }}>
          <TokenIcon
            className={className}
            sx={sx}
            token={token.symbol as TInceptionToken}
          />
        </Box>
      </Tooltip>
    );
  }

  const [logo] = token.logo;

  return (
    <Tooltip title={token.symbol} variant="outlined">
      <Box
        className={cx(classes.root, className)}
        component="img"
        src={logo?.url}
        sx={{ width: '1em', height: '1em', borderRadius: '50%', ...sx }}
      />
    </Tooltip>
  );
}
