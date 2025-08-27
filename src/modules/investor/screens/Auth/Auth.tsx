import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Container, Typography } from '@mui/material';

import { OTokenToRestake } from 'modules/api';
import { useProviderConnect, useWalletConnectModal } from 'modules/auth';
import { QueryLoading } from 'modules/common/components/QueryLoading';
import { useTranslation } from 'modules/i18n';
import { useGetInvestorInviteStatusQuery } from 'modules/investor';
import { useAuthInvestorMutation } from 'modules/investor/actions/authInvestor';
import { restakingRouteConfig } from 'modules/restaking';

import { ReactComponent as InwstethIcon } from './assets/inwstETHs.svg';
import { ReactComponent as SymbioticIcon } from './assets/symbiotic.svg';
import { CodeInput } from './components/CodeInput';
import { translation } from './translation';
import { useAuthStyles } from './useAuthStyles';

export function Auth(): JSX.Element {
  const { isConnected } = useProviderConnect();
  const { classes, cx } = useAuthStyles();
  const { t, keys } = useTranslation(translation);
  const navigate = useNavigate();
  const { handleOpen } = useWalletConnectModal();

  const { data: inviteStatus, isLoading } = useGetInvestorInviteStatusQuery(
    undefined,
    {
      skip: !isConnected,
    },
  );

  const [auth, { isLoading: isAuthLoading, error }] = useAuthInvestorMutation();

  const errorText = error && 'message' in error ? error.message : '';

  useEffect(() => {
    if (!inviteStatus || isLoading) return;

    navigate(
      restakingRouteConfig.restake.generatePath({
        token: OTokenToRestake.wstETH,
      }),
    );
  }, [inviteStatus, isLoading, navigate]);

  const handleAuth = (code: string) => {
    void auth(code);
  };

  if (isLoading) {
    return <QueryLoading />;
  }

  return (
    <Box component="section" sx={{ py: { xs: 2, md: 2.5 } }}>
      <Container>
        <div className={classes.root}>
          <div className={classes.content}>
            <div className={classes.header}>
              <SymbioticIcon
                className={cx(classes.decoration, classes.symbioticDecoration)}
              />

              <Typography className={classes.title} variant="h1">
                <Box pr={{ xs: 4, md: 10 }}>{t(keys.title1)}</Box>

                <Box textAlign="right">{t(keys.title2, undefined, true)}</Box>
              </Typography>

              <InwstethIcon className={classes.decoration} />
            </div>

            {isConnected ? (
              <CodeInput
                error={errorText}
                isLoading={isAuthLoading}
                onSubmit={handleAuth}
              />
            ) : (
              <Button
                fullWidth
                className={classes.connectWallet}
                sx={{ borderRadius: 200 }}
                variant="contained"
                onClick={handleOpen}
              >
                {t(keys.connectWallet)}
              </Button>
            )}

            <Typography className={classes.description}>
              {isConnected
                ? t(keys.description)
                : t(keys.connectWalletDescription)}
            </Typography>
          </div>
        </div>
      </Container>
    </Box>
  );
}
