import { IS_PROD } from 'modules/common/const';

/**
 * Magic number to prevent metamask fee calculation issue
 */
export const ETH_GAS_LIMIT_MULTIPLIER = 1.5;

/**
 * Number of blocks that are mined per day in Ethereum mainnet
 */
const BLOCKS_PER_DAY_MAINNET = 7_200;

/**
 * Number of blocks that are mined per day in Ethereum Holesky testnet
 */
const BLOCKS_PER_DAY_TESTNET = 7_200;

/**
 * Number of blocks that are mined per day in Ethereum network
 */
export const BLOCKS_PER_DAY = IS_PROD
  ? BLOCKS_PER_DAY_MAINNET
  : BLOCKS_PER_DAY_TESTNET;

/**
 * Name of the event that is emitted when user unstakes tokens.
 */
export const UNSTAKE_EVENT_NAME = 'Withdraw';
export const FLASH_UNSTAKE_EVENT_NAME = 'FlashWithdraw';

/**
 * Name of the event that is emitted when user claims tokens after unstaking.
 */
export const CLAIM_EVENT_NAME = 'Redeem';

/**
 * Name of the event that is emitted when user deposits tokens.
 */
export const RESTAKE_EVENT_NAME = 'Deposit';

export const BRIDGE_DEPOSITED_EVENT_NAME = 'Deposited';
