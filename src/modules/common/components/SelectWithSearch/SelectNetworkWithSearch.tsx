import { ChangeEvent, forwardRef, PropsWithoutRef, useState } from 'react';
import { uid } from 'react-uid';
import { EEthereumNetworkId } from '@ankr.com/provider';
import { Input, MenuItem, SelectChangeEvent } from '@mui/material';

import { ReactComponent as SearchIcon } from 'assets/icons/search.svg';
import {
  SelectOutline,
  TSelectOutlineProps,
} from 'modules/common/components/SelectOutline';
import { getChainTitleById } from 'modules/common/utils/getChainTitleById';
import { useTranslation } from 'modules/i18n';

import { NetworkIcon } from '../NetworkIcon';
import { translation } from './translation';
import { useSelectWithSearchStyles } from './useSelectWithSearchStyles';

interface ISelectNetworkWithSearchProps
  extends PropsWithoutRef<TSelectOutlineProps<EEthereumNetworkId>> {
  items: EEthereumNetworkId[];
}

export const SelectNetworkWithSearch = forwardRef<
  HTMLSelectElement,
  ISelectNetworkWithSearchProps
>(({ items, value, onChange, ...restProps }, ref) => {
  const { t, keys } = useTranslation(translation);
  const { classes } = useSelectWithSearchStyles();

  const [search, setSearch] = useState('');

  const searchedItems = items.filter(chainId =>
    getChainTitleById(chainId).toLowerCase().includes(search.toLowerCase()),
  );

  const renderValue = (value: EEthereumNetworkId) => {
    return (
      <div className={classes.item}>
        <NetworkIcon chainId={value} className={classes.icon} />

        {getChainTitleById(value)}
      </div>
    );
  };

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const handleClose = () => {
    setSearch('');
  };

  const handleChange = (
    e: SelectChangeEvent<EEthereumNetworkId>,
    child: React.ReactNode,
  ) => {
    if (onChange && e.target.value) {
      onChange(e, child);
    }
  };

  return (
    <SelectOutline
      ref={ref}
      MenuProps={{
        autoFocus: false,
      }}
      renderValue={renderValue}
      value={value}
      onChange={handleChange}
      onClose={handleClose}
      {...restProps}
    >
      <li className={classes.inputWrap}>
        <Input
          autoFocus
          disableUnderline
          fullWidth
          className={classes.input}
          endAdornment={<SearchIcon />}
          placeholder={t(keys.search)}
          value={search}
          onChangeCapture={handleSearch}
          onClick={e => e.stopPropagation()}
          onKeyDown={e => e.stopPropagation()}
        />
      </li>

      {searchedItems.map(value => (
        <MenuItem key={uid(value)} value={value}>
          <div className={classes.item}>
            <NetworkIcon chainId={value} className={classes.icon} />

            {getChainTitleById(value)}
          </div>
        </MenuItem>
      ))}
    </SelectOutline>
  );
});

SelectNetworkWithSearch.displayName = 'SelectTokenWithSearch';
