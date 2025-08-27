import { Box, Typography } from '@mui/material';

import { TokenProfileSchema } from 'modules/airtable';
import { InferSchemaType } from 'modules/airtable/lib/types';
import { PoolTokenIcon } from 'modules/defi/components/PoolTokenIcon';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useFeaturedDeFiCardStyles } from './useFeaturedDeFiCardStyles';

type TToken = InferSchemaType<typeof TokenProfileSchema>;

interface IPoolTitleProps {
  firstToken?: TToken;
  secondToken?: TToken;
}

export function PoolTitle({
  firstToken,
  secondToken,
}: IPoolTitleProps): JSX.Element {
  const { keys, t } = useTranslation(translation);
  const { classes } = useFeaturedDeFiCardStyles();

  const getTitle = () => {
    if (firstToken && secondToken) {
      return t(keys.poolTitle, {
        firstToken: firstToken.symbol,
        secondToken: secondToken.symbol,
      });
    }

    return firstToken?.symbol ?? secondToken?.symbol;
  };

  return (
    <Box alignItems="center" display="flex" gap={1}>
      {firstToken && (
        <PoolTokenIcon className={classes.tokenIcon} token={firstToken} />
      )}

      <Typography fontSize={14}>{getTitle()}</Typography>
    </Box>
  );
}
