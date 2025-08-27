import { FormProvider } from 'react-hook-form';
import { Box, Button, Typography } from '@mui/material';

import { ReactComponent as ArrowDownIcon } from 'assets/icons/arrow-down.svg';
import { getNativeToken } from 'modules/api';
import { useProviderConnect, useWalletConnectModal } from 'modules/auth';
import { LstExternalLink } from 'modules/common/components/LstExternalLink';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { useTranslation } from 'modules/i18n';
import { BonusMark } from 'modules/restaking/components/BonusMark';
import { RestakingLinks } from 'modules/restaking/components/RestakingLinks';
import { useEnsoQuote } from 'modules/restaking/hooks/useEnsoQuote';
import { useHasBonus } from 'modules/restaking/hooks/useHasBonus';
import { useIsExternalProvider } from 'modules/restaking/hooks/useIsExternalProvider';

import { RestakeDestinationForm } from './components/RestakeDestinationForm';
import { RestakePoolInfo } from './components/RestakePoolInfo';
import { RestakeSmartRoutingPopover } from './components/RestakeSmartRoutingPopover';
import { RestakeSummary } from './components/RestakeSummary';
import { RestakeTargetForm } from './components/RestakeTargetForm';
import { useRestakeForm } from './hooks/useRestakeForm';
import { useSetRestakeQueryParams } from './hooks/useSetRestakeQueryParams';
import { translation } from './translation';
import { useRestakeFormStyles } from './useRestakeFormStyles';

export function RestakeForm(): JSX.Element {
  const { classes } = useRestakeFormStyles();
  const { t, keys } = useTranslation(translation);

  const { form, onSubmit } = useRestakeForm();

  const formValues = form.watch();

  const { token, inceptionToken, isMinAmountReached, fromChainId } = formValues;
  const nativeToken = getNativeToken(inceptionToken);
  const tokenName = getTokenNameById(inceptionToken);

  const hasBonus = useHasBonus(nativeToken);

  const { error, isLoading } = useEnsoQuote(formValues);

  const { isConnected } = useProviderConnect();
  const { handleOpen } = useWalletConnectModal();

  const isExternalProvider = useIsExternalProvider(formValues);

  useSetRestakeQueryParams({
    token,
    chainId: fromChainId.toString(),
    inceptionToken,
  });

  return (
    <FormProvider {...form}>
      <form className={classes.root} onSubmit={onSubmit}>
        <div className={classes.formTitle}>
          <TokenIcon sx={{ fontSize: 48 }} token={inceptionToken} />

          <Box alignItems="center" display="flex" gap={1}>
            <Typography fontWeight={600} variant="h6">
              {tokenName}
            </Typography>

            <LstExternalLink token={inceptionToken} />
          </Box>

          {isExternalProvider && (
            <Box ml="auto">
              <RestakeSmartRoutingPopover />
            </Box>
          )}
        </div>

        <div className={classes.form}>
          {hasBonus && <BonusMark className={classes.mark} />}

          <RestakingLinks
            chainId={fromChainId}
            inceptionToken={inceptionToken}
            token={nativeToken}
          />

          <RestakeTargetForm />

          <Box className={classes.decoration} component={ArrowDownIcon} />

          <RestakeDestinationForm />

          <RestakeSummary />

          {isConnected ? (
            <Button
              fullWidth
              className={classes.button}
              disabled={!!error || isLoading || !isMinAmountReached}
              type="submit"
              variant="contained"
            >
              {t(keys.restake)}
            </Button>
          ) : (
            <Button
              fullWidth
              className={classes.button}
              type="button"
              variant="contained"
              onClick={handleOpen}
            >
              {t(keys.connect)}
            </Button>
          )}

          <RestakePoolInfo />
        </div>
      </form>
    </FormProvider>
  );
}
