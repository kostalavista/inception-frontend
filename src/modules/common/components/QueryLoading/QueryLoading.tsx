import { getRem } from 'modules/common/utils/styles/getRem';

import { Spinner } from '../Spinner';

export function QueryLoading(): JSX.Element {
  return <Spinner isCentered size={getRem(90)} thickness={1.5} />;
}
