import { Link } from 'react-router-dom';
import { uid } from 'react-uid';
import { Box, BoxProps } from '@mui/material';
import BigNumber from 'bignumber.js';

import { OTokenToRestake, TTokenToRestake } from 'modules/api';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import { Tooltip } from 'modules/common/components/Tooltip';
import { ZERO } from 'modules/common/const';
import { availableTokens } from 'modules/common/featureConfig';
import { useTranslation } from 'modules/i18n';
import { restakingRouteConfig } from 'modules/restaking';

import { translation } from './translation';
import { useRestakedCardStyles } from './useRestakedCardStyles';

const MAX_VISIBLE_TOKENS = 5;

interface IRestakableTokensProps extends BoxProps {
  balances: Record<TTokenToRestake, BigNumber>;
  isLoading: boolean;
}

export function RestakableTokens({
  balances,
  isLoading,
  ...restProps
}: IRestakableTokensProps): JSX.Element | null {
  const { t, keys } = useTranslation(translation);
  const { classes } = useRestakedCardStyles();

  const tokensWithBalance = Object.values(OTokenToRestake).filter(
    token => availableTokens[token] && balances[token].isGreaterThan(ZERO),
  );

  const visibleTokens = tokensWithBalance.slice(0, MAX_VISIBLE_TOKENS);

  const hiddenTokens = tokensWithBalance.slice(MAX_VISIBLE_TOKENS);

  if (isLoading) {
    return null;
  }

  return (
    <Box alignItems="center" display="inline-flex" {...restProps}>
      {visibleTokens.map(token => (
        <Tooltip key={uid(token)} title={t(keys.restake)}>
          <Link
            className={classes.tokenLink}
            to={restakingRouteConfig.restake.generatePath({ token })}
          >
            <TokenIcon className={classes.tokenIcon} token={token} />
          </Link>
        </Tooltip>
      ))}

      {!!hiddenTokens.length && (
        <Tooltip
          title={hiddenTokens.map(token => (
            <Link
              className={classes.tokenLink}
              to={restakingRouteConfig.restake.generatePath({ token })}
            >
              <TokenIcon className={classes.tokenIcon} token={token} />
            </Link>
          ))}
        >
          <Box sx={{ cursor: 'pointer', ml: 0.5 }}>+{hiddenTokens.length}</Box>
        </Tooltip>
      )}
    </Box>
  );
}
