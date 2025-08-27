import { Skeleton, ThemeProvider } from '@mui/material';

import { OBaseToken } from 'modules/api';
import { useProviderConnect } from 'modules/auth';
import {
  BASE_TOKENS_PRICE_EMPTY_RESULT,
  useGetBaseTokensPriceQuery,
} from 'modules/common/actions/getBaseTokenPrice';
import { useGetEigenAirdropBalanceQuery } from 'modules/common/actions/getEigenAirdropBalance';
import { useGetEigenBalanceQuery } from 'modules/common/actions/getEigenBalance';
import { EigenRestakeBanner } from 'modules/common/components/EigenRestakeBanner';
import {
  ACTION_CACHE_TIME,
  ETH_NETWORK_BY_ENV,
  IS_PROD,
  ZERO,
} from 'modules/common/const';
import { lightTheme } from 'modules/themes';

import { Balance } from './Balance';
import { Claim } from './Claim';
import { useEigenClaimBannerStyles } from './useEigenClaimBannerStyles';

export function EigenClaimBanner(): JSX.Element {
  const { classes } = useEigenClaimBannerStyles();
  const { isConnected } = useProviderConnect();

  const { data: balance = ZERO, isFetching: isBalanceLoading } =
    useGetEigenBalanceQuery(ETH_NETWORK_BY_ENV, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
      skip: !isConnected || !IS_PROD,
    });

  const { data: airdropBalance = ZERO, isFetching: isAirdropBalanceLoading } =
    useGetEigenAirdropBalanceQuery(ETH_NETWORK_BY_ENV, {
      refetchOnMountOrArgChange: ACTION_CACHE_TIME,
      skip: !isConnected || !IS_PROD,
    });

  const {
    data: baseTokenPrice = BASE_TOKENS_PRICE_EMPTY_RESULT,
    isFetching: isPriceLoading,
  } = useGetBaseTokensPriceQuery(undefined, {
    refetchOnMountOrArgChange: ACTION_CACHE_TIME,
  });

  const isAirdropBalancePositive = airdropBalance.isGreaterThan(ZERO);

  const balanceUsd = balance.multipliedBy(baseTokenPrice[OBaseToken.EIGEN]);

  if (isBalanceLoading || isAirdropBalanceLoading || isPriceLoading) {
    return (
      <Skeleton
        className={classes.skeleton}
        component="div"
        height={92}
        variant="rectangular"
        width="100%"
      />
    );
  }

  if (!isConnected || !(balance.gt(ZERO) || isAirdropBalancePositive))
    return <EigenRestakeBanner />;

  return (
    <ThemeProvider theme={lightTheme}>
      <div className={classes.root}>
        <Balance
          balance={balance}
          balanceUsd={balanceUsd}
          chainId={ETH_NETWORK_BY_ENV}
        />

        {isAirdropBalancePositive && (
          <>
            <div className={classes.divider} />

            <Claim balance={airdropBalance} />
          </>
        )}
      </div>
    </ThemeProvider>
  );
}
