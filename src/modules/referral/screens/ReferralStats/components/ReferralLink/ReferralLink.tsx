import CopyToClipboard from 'react-copy-to-clipboard';
import { Box, IconButton, Typography } from '@mui/material';

import { ReactComponent as CopyIcon } from 'assets/icons/copy-icon.svg';
import { ReactComponent as SuccessIcon } from 'assets/icons/success-icon.svg';
import { useCopyClick } from 'modules/common/hooks/useCopyClick';
import { useTranslation } from 'modules/i18n';
import { useReferralLink } from 'modules/referral/hooks/useReferralLink';

import { translation } from './translation';
import { useReferralLinkStyles } from './useReferralLinkStyles';

interface IReferralLinkProps {
  onlyBox?: boolean;
}

export function ReferralLink({ onlyBox }: IReferralLinkProps): JSX.Element {
  const { classes } = useReferralLinkStyles();
  const { t, keys } = useTranslation(translation);
  const { isCopied, handleCopy } = useCopyClick();

  const link = useReferralLink();

  return (
    <Box>
      {!onlyBox && (
        <Typography fontWeight={600} sx={{ mb: 2 }}>
          {t(keys.title)}
        </Typography>
      )}

      <Box className={classes.linkBox}>
        <Typography
          className={classes.linkText}
          overflow="hidden"
          textOverflow="ellipsis"
          whiteSpace="nowrap"
        >
          {link}
        </Typography>

        <CopyToClipboard text={link} onCopy={handleCopy}>
          <IconButton disableRipple className={classes.copyButton}>
            {isCopied ? (
              <SuccessIcon className={classes.copyIcon} />
            ) : (
              <CopyIcon className={classes.copyIcon} />
            )}
          </IconButton>
        </CopyToClipboard>
      </Box>
    </Box>
  );
}
