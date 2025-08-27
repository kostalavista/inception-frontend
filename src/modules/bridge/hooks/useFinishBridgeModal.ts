import { IUseDiagolData, useDialog } from 'modules/dialogs';

import { FINISH_BRIDGE_DIALOG_ID } from '../const';

export const useFinishBridgeModal = (): IUseDiagolData<never> =>
  useDialog(FINISH_BRIDGE_DIALOG_ID);
