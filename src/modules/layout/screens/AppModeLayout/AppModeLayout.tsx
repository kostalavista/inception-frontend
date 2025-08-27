import { ElementType, PropsWithChildren } from 'react';
import { useSelector } from 'react-redux';
import { Box, Container, Typography } from '@mui/material';

import { AdvancedSwitch } from 'modules/layout/components/AdvancedSwitch';
import { useAppModeWatcher } from 'modules/layout/hooks/useAppModeWatcher';
import { selectAppMode } from 'modules/layout/store/appMode';
import { useIsMDUp } from 'modules/themes';

import { Sidebar } from './components/Sidebar';
import { useAppModeLayoutStyles } from './useAppModeLayoutStyles';

interface IAppModeLayoutProps {
  title: string;
  icon: ElementType;
  redirectToRestaking?: boolean;
}

export function AppModeLayout({
  children,
  title,
  icon,
  redirectToRestaking,
}: PropsWithChildren<IAppModeLayoutProps>): JSX.Element {
  const { classes } = useAppModeLayoutStyles();
  const { isAdvanced } = useSelector(selectAppMode);

  const isMDUp = useIsMDUp();

  useAppModeWatcher();

  return (
    <Box component="section" sx={{ py: { xs: 2, md: 2.5 } }}>
      {isMDUp && (
        <Container maxWidth={false}>
          <AdvancedSwitch redirectToRestaking={redirectToRestaking} />
        </Container>
      )}

      <Container maxWidth="lg">
        <Box
          className={classes.titleBox}
          justifyContent={isMDUp && isAdvanced ? 'center' : 'flex-start'}
        >
          <Box className={classes.icon} component={icon} />

          <Typography className={classes.title} component="h2">
            {title}
          </Typography>

          {!isMDUp && (
            <AdvancedSwitch
              redirectToRestaking={redirectToRestaking}
              size="small"
            />
          )}
        </Box>

        <div className={classes.contentBox}>
          {!isAdvanced && <Sidebar />}

          <Box maxWidth={{ md: 570 }} mx={isAdvanced ? 'auto' : 0} width="100%">
            {children}
          </Box>
        </div>
      </Container>
    </Box>
  );
}
