import { EEthereumNetworkId } from '@ankr.com/provider';
import { Days, Milliseconds, Seconds } from '@ankr.com/utils';
import BigNumber from 'bignumber.js';

import { TEnv } from './types';

export const ENV = import.meta.env.VITE_ENV as TEnv;

export const IS_DEV = !ENV || ENV === 'dev';

export const IS_STAGE = ENV === 'stage';

export const IS_PROD = ENV === 'prod';

export const IS_LOCAL = import.meta.env.VITE_IS_LOCAL === 'true';

export const ETH_NETWORK_BY_ENV = IS_PROD
  ? EEthereumNetworkId.mainnet
  : EEthereumNetworkId.holesky;

export const SOCIAL_LINK = {
  discord: 'https://discord.gg/Kby5r2yYWu',
  medium: 'https://medium.com/@InceptionLRT',
  telegram: 'https://t.me/inceptionlrt',
  twitter: 'https://twitter.com/InceptionLRT',
  linkedIn: 'https://www.linkedin.com/company/inceptionlrt/',
};

export const ROOT_PATH = '/';

export const PROD_HOSTNAME = 'www.inceptionlrt.com';

/**
 * Link to the docs on the external site.
 */
export const DOCS_LINK = 'https://docs.inceptionlrt.com/';

/**
 * Link to the get test tokens on the external site.
 */
export const GET_TEST_TOKENS_LINK =
  'https://docs.inceptionlrt.com/guides/restake-assets';

export const ZERO = new BigNumber(0);
export const ONE = new BigNumber(1);

/**
 * Address of the zero account.
 * Can also be used as a placeholder for unknown addresses.
 */
export const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000';

/**
 * Number of decimal places for displaying USD
 */
export const DECIMAL_PLACES_USD = 0;

/**
 * Number of decimal places for displaying numbers
 */
export const DECIMAL_PLACES_SHORT = 2;

/**
 * Number of decimal places for displaying numbers
 */
export const DECIMAL_PLACES = 4;

/**
 * Number of decimal places for displaying numbers
 */
export const DECIMAL_PLACES_LONG = 8;

/**
 * Number of decimal places for displaying percentages
 */
export const PERCENTAGE_DECIMALS = 1;

export const ERC20_TOKEN_DECIMALS = 18;

export const ETH_SCALE = 10 ** ERC20_TOKEN_DECIMALS;

/**
 * Time for caching data in seconds.
 */
export const ACTION_CACHE_TIME: Seconds = 60;

export const ACTION_CACHE_TIME_LONG: Seconds = 600;

/**
 * 100% - number for calculating percentages
 */
export const HUNDRED_PERCENT = 100;

/**
 * Media query for screens with high DPR.
 * Used for specifying background images.
 */
export const HIGH_DPR_MEDIA_QUERY =
  '(-webkit-min-device-pixel-ratio: 1.5) and (min-resolution: 144dpi)';

/**
 * Number of retries for getting transaction data.
 */
export const TX_DATA_RETRIES = 100;

export const TX_DATA_POLL_INTERVAL: Milliseconds = 1000;

export const TX_DATA_POLL_INTERVAL_MAX: Milliseconds = 5000;

export const TOTAL_UNSTAKING_PERIOD: Days = 15;

export const TOTAL_ETH_UNSTAKING_PERIOD: Days = 23;

/**
 * Number of retries for getting past events data.
 */
export const PAST_EVENTS_DATA_RETRIES = 10;

export const PAST_EVENTS_DATA_POLL_INTERVAL: Milliseconds = 1000;

export const PAST_EVENTS_DATA_POLL_INTERVAL_MAX: Milliseconds = 5000;

export const EIGEN_RESTAKE_LINK = 'https://app.eigenlayer.xyz/restake';

export const COOKIE3_SITE_ID = 654;

export const ENSO_LINK = 'https://www.enso.finance/';
