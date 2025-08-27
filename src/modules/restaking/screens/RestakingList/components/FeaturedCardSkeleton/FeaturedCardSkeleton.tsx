import { Skeleton } from '@mui/material';

export function FeaturedCardSkeleton(): JSX.Element {
  return (
    <Skeleton
      component="div"
      height={200}
      sx={{ borderRadius: '20px' }}
      variant="rectangular"
      width="100%"
    />
  );
}
