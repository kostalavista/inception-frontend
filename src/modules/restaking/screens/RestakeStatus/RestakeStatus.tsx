import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Box, Container } from '@mui/material';
import BigNumber from 'bignumber.js';

import { useProviderConnect } from 'modules/auth';
import { ZERO } from 'modules/common/const';
import { restakingRouteConfig } from 'modules/restaking/restakingRouteConfig';
import { selectRestake } from 'modules/restaking/store/restake';

import { RestakingProgress } from './components/RestakingProgress';

export function RestakeStatus(): JSX.Element {
  const { isConnected, isLoading: isConnectedLoading } = useProviderConnect();
  const { amount } = useSelector(selectRestake);
  const navigate = useNavigate();

  const hasFilledValues = new BigNumber(amount).isGreaterThan(ZERO);

  useEffect(() => {
    if ((hasFilledValues && isConnected) || isConnectedLoading) return;

    navigate(restakingRouteConfig.restake.generatePath());
  }, [hasFilledValues, isConnected, navigate, isConnectedLoading]);

  return (
    <Box component="section" sx={{ py: { xs: 5, md: 8 } }}>
      <Container maxWidth={false} sx={{ maxWidth: 618 }}>
        <RestakingProgress />
      </Container>
    </Box>
  );
}
