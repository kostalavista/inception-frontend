import CopyToClipboard from 'react-copy-to-clipboard';
import { Button, ButtonProps } from '@mui/material';

import { useCopyClick } from 'modules/common/hooks/useCopyClick';
import { useTranslation } from 'modules/i18n';
import { useReferralLink } from 'modules/referral/hooks/useReferralLink';

import { translation } from './translation';

export function CopyReferralLinkButton(
  props: Omit<ButtonProps, 'onClick'>,
): JSX.Element {
  const { t, keys } = useTranslation(translation);

  const { handleCopy } = useCopyClick();

  const link = useReferralLink();

  return (
    <CopyToClipboard text={link} onCopy={handleCopy}>
      <Button {...props}>{t(keys.copy)}</Button>
    </CopyToClipboard>
  );
}
