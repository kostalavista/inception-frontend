import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Box, Switch, SwitchProps, Typography } from '@mui/material';

import { useTranslation } from 'modules/i18n';
import { selectAppMode, setIsAdvanced } from 'modules/layout/store/appMode';
import { restakingRouteConfig } from 'modules/restaking';

import { translation } from './translation';

interface IAdvancedSwitchProps extends Pick<SwitchProps, 'sx' | 'size'> {
  redirectToRestaking?: boolean;
}

export function AdvancedSwitch({
  sx,
  size,
  redirectToRestaking,
}: IAdvancedSwitchProps): JSX.Element {
  const { keys, t } = useTranslation(translation);
  const { isAdvanced } = useSelector(selectAppMode);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAdvancedChange = () => {
    const value = !isAdvanced;
    dispatch(setIsAdvanced(value));

    if (value && redirectToRestaking) {
      navigate(restakingRouteConfig.restaking.generatePath());
    }
  };

  return (
    <Box alignItems="center" display="flex" gap={1.5}>
      <Switch
        checked={isAdvanced}
        size={size}
        sx={{ ml: 'auto', ...sx }}
        onChange={handleAdvancedChange}
      />

      <Typography fontSize={14}>{t(keys.label)}</Typography>
    </Box>
  );
}
