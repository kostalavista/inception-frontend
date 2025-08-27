import { Components, Theme } from '@mui/material';

import { RadioIcon } from 'modules/common/components/RadioIcon';

type TGetComponent = (theme: Theme) => Components['MuiRadio'];

export const getMuiRadio: TGetComponent = () => ({
  defaultProps: {
    checkedIcon: <RadioIcon checked />,
    icon: <RadioIcon />,
  },
});
