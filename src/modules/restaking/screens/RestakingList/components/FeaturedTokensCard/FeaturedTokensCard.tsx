import { useEffect, useState } from 'react';
import { uid } from 'react-uid';
import { ThemeProvider } from '@mui/material';
import Autoplay from 'embla-carousel-autoplay';
import useEmblaCarousel from 'embla-carousel-react';

import { getTokensInfo } from 'modules/common/utils/getTokenInfo';
import { useTranslation } from 'modules/i18n';
import { restakingRouteConfig } from 'modules/restaking/restakingRouteConfig';
import { darkTheme } from 'modules/themes/darkTheme';

import { FeaturedCardPagination } from '../FeaturedCardPagination';
import { FeaturedCardSkeleton } from '../FeaturedCardSkeleton';
import { FeaturedCardTitle } from '../FeaturedCardTitle';
import { ReactComponent as LrtIcon } from './assets/lrt.svg';
import { Points } from './Points';
import { Protocols } from './Protocols';
import { TokenItem } from './TokenItem';
import { translation } from './translation';
import { useFeaturedTokens } from './useFeaturedTokens';
import { useFeaturedTokensCardStyles } from './useFeaturedTokensCardStyles';

const tokensInfo = getTokensInfo();

export function FeaturedTokensCard(): JSX.Element {
  const { classes, cx } = useFeaturedTokensCardStyles();
  const { keys, t } = useTranslation(translation);
  const { data: tokens = [], isLoading } = useFeaturedTokens();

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
        <FeaturedCardTitle icon={<LrtIcon />} label={t(keys.title)} />

        <div ref={emblaRef} className={cx(classes.tokens, 'embla')}>
          <div className={cx(classes.container, 'embla__container')}>
            {tokens.map(token => (
              <TokenItem
                key={uid(token)}
                apr={token.apr}
                link={restakingRouteConfig.restake.generatePath({
                  token: token.token,
                })}
                pointsSlot={token.points && <Points points={token.points} />}
                protocolsSlot={
                  <Protocols protocols={tokensInfo[token.token].protocols} />
                }
                token={token.token}
              />
            ))}
          </div>
        </div>

        {tokens.length > 1 && (
          <FeaturedCardPagination
            active={active}
            items={tokens.length}
            onChange={handlePagination}
          />
        )}
      </div>
    </ThemeProvider>
  );
}
