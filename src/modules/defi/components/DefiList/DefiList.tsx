import { useMemo } from 'react';
import { uid } from 'react-uid';
import { Button } from '@mui/material';

import { getPoolPoints } from 'modules/api';
import { useDeFiPoolsStat } from 'modules/defi/hooks/useDeFiPoolsStat';
import { useFilteredDeFiPools } from 'modules/defi/hooks/useFilteredDeFiPools';
import { getInceptionToken } from 'modules/defi/utils/getInceptionToken';
import { getInceptionTokenPair } from 'modules/defi/utils/getInceptionTokenPair';
import { getPoolChainId } from 'modules/defi/utils/getPoolChainId';
import { getPoolType } from 'modules/defi/utils/getPoolType';
import { getProtocolLogo } from 'modules/defi/utils/getProtocolLogo';
import { getProtocolName } from 'modules/defi/utils/getProtocolName';
import { useTranslation } from 'modules/i18n';

import { EmptyPools } from '../EmptyPools';
import { NetworkCell } from '../NetworkCell';
import { PoolCell } from '../PoolCell';
import { PoolTokenCell } from '../PoolTokenCell';
import { ProtocolCell } from '../ProtocolCell';
import { ListHeader } from './ListHeader';
import { ListItem } from './ListItem';
import { SkeletonItem } from './SkeletonItem';
import { translation } from './translation';
import { useDefiListStyles } from './useDefiListStyles';

export function DefiList(): JSX.Element {
  const { t, keys } = useTranslation(translation);
  const { classes } = useDefiListStyles();

  const { pools, isLoading } = useFilteredDeFiPools();
  const { data: stat = {}, isLoading: isStatLoading } = useDeFiPoolsStat();

  const isEmpty = useMemo(
    () => !(isLoading || pools.length),
    [pools, isLoading],
  );

  if (isEmpty) {
    return <EmptyPools />;
  }

  return (
    <div className={classes.root}>
      <ListHeader />

      {isLoading ? (
        <SkeletonItem />
      ) : (
        pools.map(pool => (
          <ListItem
            key={uid(pool)}
            apr={stat[pool.lamaId]?.apr}
            assetSlot={
              <PoolCell
                firstToken={getInceptionToken(pool)}
                secondToken={getInceptionTokenPair(pool)}
              />
            }
            buttonSlot={
              pool.link && (
                <Button
                  fullWidth
                  className={classes.button}
                  href={pool.link}
                  rel="noreferrer"
                  target="_blank"
                  variant="contained"
                >
                  {t(keys.deposit)}
                </Button>
              )
            }
            isLoading={isStatLoading}
            lrtSlot={<PoolTokenCell token={getInceptionToken(pool)} />}
            lstSlot={<PoolTokenCell token={getInceptionTokenPair(pool)} />}
            networksSlot={<NetworkCell chainId={getPoolChainId(pool)} />}
            points={getPoolPoints(pool)}
            protocolsSlot={
              <ProtocolCell
                img={getProtocolLogo(pool)}
                name={getProtocolName(pool)}
              />
            }
            tvl={stat[pool.lamaId]?.tvl}
            type={getPoolType(pool)}
          />
        ))
      )}
    </div>
  );
}
