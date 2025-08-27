import { ChangeEvent, forwardRef, PropsWithoutRef, useState } from 'react';
import { uid } from 'react-uid';
import { Input, MenuItem, SelectChangeEvent } from '@mui/material';

import { ReactComponent as SearchIcon } from 'assets/icons/search.svg';
import {
  TExtraTokenToRestake,
  TInceptionToken,
  TTokenToRestake,
} from 'modules/api';
import {
  SelectOutline,
  TSelectOutlineProps,
} from 'modules/common/components/SelectOutline';
import { TokenIcon } from 'modules/common/components/TokenIcon';
import { getTokenNameById } from 'modules/common/utils/getTokenNameById';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useSelectWithSearchStyles } from './useSelectWithSearchStyles';

type TToken = TInceptionToken | TTokenToRestake | TExtraTokenToRestake;

interface ISelectTokenWithSearchProps
  extends PropsWithoutRef<TSelectOutlineProps<TToken>> {
  items: TToken[];
}

export const SelectTokenWithSearch = forwardRef<
  HTMLSelectElement,
  ISelectTokenWithSearchProps
>(({ items, value, onChange, ...restProps }, ref) => {
  const { classes } = useSelectWithSearchStyles();
  const { t, keys } = useTranslation(translation);

  const [search, setSearch] = useState('');

  const searchedItems = items.filter(token =>
    token.toLowerCase().includes(search.toLowerCase()),
  );

  const renderValue = (value: TToken) => {
    return (
      <div className={classes.item}>
        <TokenIcon className={classes.icon} token={value} />

        {getTokenNameById(value)}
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
    e: SelectChangeEvent<TToken>,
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
            <TokenIcon className={classes.icon} token={value} />

            {getTokenNameById(value)}
          </div>
        </MenuItem>
      ))}
    </SelectOutline>
  );
});

SelectTokenWithSearch.displayName = 'SelectTokenWithSearch';
