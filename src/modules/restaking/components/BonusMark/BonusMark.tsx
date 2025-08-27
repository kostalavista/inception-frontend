import { ReactElement } from 'react';
import { Box } from '@mui/material';

import { Tooltip } from 'modules/common/components/Tooltip';
import { useTranslation } from 'modules/i18n';

import { ReactComponent as MarkIcon } from '../../assets/mark.svg';
import { translation } from './translation';
import { useMarkStyles } from './useMarkStyles';

interface Props {
  className?: string;
}

export function BonusMark({ className }: Props): ReactElement {
  const { classes, cx } = useMarkStyles();
  const { t, keys } = useTranslation(translation);

  return (
    <Tooltip title={t(keys.tooltip)}>
      <div className={cx(classes.container, className)}>
        <Box component={MarkIcon} sx={{ width: '1em', height: '1em' }} />
      </div>
    </Tooltip>
  );
}
