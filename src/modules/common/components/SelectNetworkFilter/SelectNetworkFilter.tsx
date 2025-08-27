import { uid } from 'react-uid';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { Box, Checkbox, MenuItem, SelectChangeEvent } from '@mui/material';

import { NetworkIcon } from 'modules/common/components/NetworkIcon';
import { getChainTitleById } from 'modules/common/utils/getChainTitleById';
import { useTranslation } from 'modules/i18n';

import { SelectFilter } from '../SelectFilter';
import { translation } from './translation';

interface ISelectNetworkProps {
  chains: EEthereumNetworkId[];
  value: EEthereumNetworkId[];
  isLoading: boolean;
  onChange: (event: SelectChangeEvent<number[]>) => void;
  onReset: () => void;
  onSelectAll: () => void;
}

export function SelectNetworkFilter({
  chains,
  value,
  isLoading,
  onChange,
  onReset,
  onSelectAll,
}: ISelectNetworkProps): JSX.Element {
  const { keys, t } = useTranslation(translation);

  const renderValue = (value: number[] = []) => {
    if (!value.length) return t(keys.all);

    if (value.length === 1) {
      const [chainId] = value;

      return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <NetworkIcon chainId={chainId} sx={{ width: 24, height: 24 }} />

          {getChainTitleById(chainId)}
        </Box>
      );
    }

    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {value.map(chainId => (
            <NetworkIcon
              key={uid(chainId)}
              chainId={chainId}
              sx={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                marginLeft: -0.5,
              }}
            />
          ))}
        </Box>

        {t(keys.count, { count: value.length })}
      </Box>
    );
  };

  return (
    <SelectFilter
      multiple
      isLoading={isLoading}
      renderValue={renderValue}
      sx={{ width: '100%' }}
      value={value}
      onChange={onChange}
      onReset={onReset}
      onSelectAll={onSelectAll}
    >
      {chains.map(chain => (
        <MenuItem key={chain} value={chain}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Checkbox checked={value.includes(chain)} sx={{ p: 0 }} />

            <NetworkIcon chainId={chain} sx={{ width: 24, height: 24 }} />

            {getChainTitleById(chain)}
          </Box>
        </MenuItem>
      ))}
    </SelectFilter>
  );
}
