import { uid } from 'react-uid';

import { useFeaturedCardPaginationStyles } from './useFeaturedCardPaginationStyles';

interface IFeaturedCardPaginationProps {
  items: number;
  active: number;
  onChange(value: number): void;
}

export function FeaturedCardPagination({
  items,
  active,
  onChange,
}: IFeaturedCardPaginationProps): JSX.Element {
  const { classes, cx } = useFeaturedCardPaginationStyles();

  return (
    <div className={classes.root}>
      {[...new Array(items)].map((_, index) => (
        <div
          key={uid(index)}
          aria-label="Paginate"
          className={cx(classes.item, {
            [classes.itemActive]: active === index,
          })}
          onClick={() => onChange(index)}
        />
      ))}
    </div>
  );
}
