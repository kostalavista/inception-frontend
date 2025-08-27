import { Link } from 'react-router-dom';
import { uid } from 'react-uid';
import { Button } from '@mui/material';

import { OTokenToRestake } from 'modules/api';
import { useTranslation } from 'modules/i18n';
import { restakingRouteConfig } from 'modules/restaking';

import { useRestakingList } from '../../useRestakingList';
import { EmptyList } from '../EmptyList';
import { TokenNetworks } from '../TokenNetworks';
import { TokenPoints } from '../TokenPoints';
import { TokenProtocols } from '../TokenProtocols';
import { ListHeader } from './ListHeader';
import { ListItem } from './ListItem';
import { translation } from './translation';
import { useTokenListStyles } from './useTokenListStyles';

export function TokenList(): JSX.Element {
  const { classes } = useTokenListStyles();
  const { t, keys } = useTranslation(translation);

  const { data: tokens = [], isLoading } = useRestakingList();

  if (!tokens.length) {
    return <EmptyList />;
  }

  return (
    <div className={classes.root}>
      <ListHeader />

      {tokens.map(({ token, tvl, apr, points, protocols, type, chainId }) => (
        <ListItem
          key={uid(token)}
          apr={apr}
          buttonSlot={
            <Button
              fullWidth
              className={classes.button}
              component={Link}
              to={restakingRouteConfig.restake.generatePath({
                token: OTokenToRestake[token],
              })}
              variant="contained"
            >
              {t(keys.restake)}
            </Button>
          }
          isLoading={isLoading}
          networksSlot={<TokenNetworks chainId={chainId} />}
          pointsSlot={points && <TokenPoints points={points} token={token} />}
          protocolsSlot={<TokenProtocols protocol={protocols} />}
          token={token}
          tvl={tvl}
          type={type}
        />
      ))}
    </div>
  );
}
