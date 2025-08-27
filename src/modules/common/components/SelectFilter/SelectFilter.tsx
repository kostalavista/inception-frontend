import { PropsWithChildren } from 'react';
import { Button, ListSubheader, SelectProps, Skeleton } from '@mui/material';
import { SelectInputProps } from '@mui/material/Select/SelectInput';

import { ReactComponent as ClearIcon } from 'assets/icons/clear-icon.svg';
import { Select } from 'modules/common/components/Select/Select';
import { useTranslation } from 'modules/i18n';

import { translation } from './translation';
import { useSelectFilterStyles } from './useSelectFilterStyles';

interface ISelectFilterProps<T> extends Partial<SelectInputProps<T>> {
  onSelectAll: () => void;
  onReset: () => void;
  isLoading?: boolean;
  classes?: SelectProps['classes'];
  className?: SelectProps['className'];
}

export function SelectFilter<T>({
  onSelectAll,
  onReset,
  isLoading,
  children,
  classes: externalClasses = {},
  ...selectProps
}: PropsWithChildren<ISelectFilterProps<T>>): JSX.Element {
  const { keys, t } = useTranslation(translation);
  const { classes, cx } = useSelectFilterStyles();

  const { select: externalSelectClass, ...restClasses } = externalClasses;

  return (
    <>
      {isLoading && <Skeleton className={classes.skeleton} variant="rounded" />}

      {!isLoading && (
        <Select
          {...selectProps}
          displayEmpty
          classes={{
            select: cx(classes.select, externalSelectClass),
            ...restClasses,
          }}
          MenuProps={{
            classes: { list: classes.paper },
            disableAutoFocusItem: true,
            anchorOrigin: {
              vertical: 'bottom',
              horizontal: 'right',
            },
            transformOrigin: {
              vertical: 'top',
              horizontal: 'right',
            },
          }}
        >
          <ListSubheader classes={{ root: classes.header }}>
            <Button
              className={classes.button}
              size="small"
              onClick={onSelectAll}
            >
              {t(keys.selectAll)}
            </Button>

            <Button
              className={classes.button}
              size="small"
              startIcon={<ClearIcon />}
              onClick={onReset}
            >
              {t(keys.clear)}
            </Button>
          </ListSubheader>

          {children}
        </Select>
      )}
    </>
  );
}
