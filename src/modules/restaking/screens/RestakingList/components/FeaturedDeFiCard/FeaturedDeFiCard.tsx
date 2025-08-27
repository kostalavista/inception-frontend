import { useEffect, useState } from 'react';
import { uid } from 'react-uid';
import { ThemeProvider } from '@mui/material';
import Autoplay from 'embla-carousel-autoplay';
import useEmblaCarousel from 'embla-carousel-react';

import { ACTION_CACHE_TIME_LONG } from 'modules/common/const';
import { getInceptionToken } from 'modules/defi/utils/getInceptionToken';
import { getInceptionTokenPair } from 'modules/defi/utils/getInceptionTokenPair';
import { getPoolChainId } from 'modules/defi/utils/getPoolChainId';
import { getProtocolLogo } from 'modules/defi/utils/getProtocolLogo';
import { getProtocolName } from 'modules/defi/utils/getProtocolName';
import { useTranslation } from 'modules/i18n';
import { useGetFeaturedDeFiPoolsQuery } from 'modules/restaking/actions/getFeaturedDeFiPools';
import { darkTheme } from 'modules/themes/darkTheme';

import { FeaturedCardPagination } from '../FeaturedCardPagination';
import { FeaturedCardSkeleton } from '../FeaturedCardSkeleton';
import { FeaturedCardTitle } from '../FeaturedCardTitle';
import { ReactComponent as DefiIcon } from './assets/defi.svg';
import { Chain } from './Chain';
import { PoolItem } from './PoolItem';
import { PoolTitle } from './PoolTitle';
import { Protocol } from './Protocol';
import { translation } from './translation';
import { useFeaturedDeFiCardStyles } from './useFeaturedDeFiCardStyles';

export function FeaturedDeFiCard(): JSX.Element {
  const { classes, cx } = useFeaturedDeFiCardStyles();
  const { keys, t } = useTranslation(translation);
  const { data: pools = [], isLoading } = useGetFeaturedDeFiPoolsQuery(
    undefined,
    {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME_LONG,
    },
  );

  const [active, setActive] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel({}, [
    Autoplay({ stopOnMouseEnter: true }),
  ]);

  useEffect(() => {
    if (!emblaApi) return;

    setActive(emblaApi.selectedScrollSnap());

    emblaApi.on('select', () => setActive(emblaApi.selectedScrollSnap()));
  }, [emblaApi]);

  const handlePagination = (index: number) => {
    emblaApi?.scrollTo(index);
  };

  if (isLoading) {
    return <FeaturedCardSkeleton />;
  }

  return (
    <ThemeProvider theme={darkTheme}>
      <div className={classes.root}>
        <FeaturedCardTitle icon={<DefiIcon />} label={t(keys.title)} />

        <div ref={emblaRef} className={cx(classes.pools, 'embla')}>
          <div className={cx(classes.container, 'embla__container')}>
            {pools.map(pool => {
              const chainId = getPoolChainId(pool);
              const protocolName = getProtocolName(pool);

              return (
                <PoolItem
                  key={uid(pool)}
                  chainSlot={chainId && <Chain chainId={chainId} />}
                  link={pool.link}
                  protocolSlot={
                    protocolName && (
                      <Protocol
                        logo={getProtocolLogo(pool)}
                        name={protocolName}
                      />
                    )
                  }
                  titleSlot={
                    <PoolTitle
                      firstToken={getInceptionToken(pool)}
                      secondToken={getInceptionTokenPair(pool)}
                    />
                  }
                />
              );
            })}
          </div>
        </div>

        {pools.length > 1 && (
          <FeaturedCardPagination
            active={active}
            items={pools.length}
            onChange={handlePagination}
          />
        )}
      </div>
    </ThemeProvider>
  );
}
