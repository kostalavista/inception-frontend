import { Milliseconds } from '@ankr.com/utils';

export const sleep = (ms: Milliseconds): Promise<unknown> =>
  new Promise(resolve => {
    setTimeout(resolve, ms);
  });
