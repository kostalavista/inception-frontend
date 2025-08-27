import { Typography } from '@mui/material';

import { TokenProfileSchema } from 'modules/airtable';
import { InferSchemaType } from 'modules/airtable/lib/types';
import { PoolTokenIcon } from 'modules/defi/components/PoolTokenIcon';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { usePoolCellStyles } from './usePoolCellStyles';

type TToken = InferSchemaType<typeof TokenProfileSchema>;

interface IPoolCellProps {
  firstToken?: TToken;
  secondToken?: TToken;
}

export function PoolCell({
  firstToken,
  secondToken,
}: IPoolCellProps): JSX.Element {
  const { classes } = usePoolCellStyles();
  const { keys, t } = useTranslation(translation);

  const getTitle = () => {
    if (firstToken && secondToken) {
      return t(keys.title, {
        firstToken: firstToken.symbol,
        secondToken: secondToken.symbol,
      });
    }

    return firstToken?.symbol ?? secondToken?.symbol;
  };

  return (
    <div className={classes.root}>
      <div className={classes.tokens}>
        {firstToken && (
          <PoolTokenIcon className={classes.token} token={firstToken} />
        )}

        {secondToken && (
          <PoolTokenIcon className={classes.token} token={secondToken} />
        )}
      </div>

      <Typography className={classes.title}>{getTitle()}</Typography>
    </div>
  );
}
