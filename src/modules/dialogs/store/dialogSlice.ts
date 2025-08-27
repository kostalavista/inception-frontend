/* eslint-disable no-param-reassign */
import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { RootState } from 'store';

export interface IDialogState {
  currentModal?: string;
  context?: unknown;
}

const initialState: IDialogState = {};

export const dialogSlice = createSlice({
  name: 'dialog',
  initialState,
  reducers: {
    openDialog: (state, action: PayloadAction<IDialogState>) => {
      state.currentModal = action.payload.currentModal;
      state.context = action.payload.context;
    },
    closeDialog: state => {
      state.currentModal = undefined;
      state.context = undefined;
    },
  },
});

const selectDialogRoot = (state: RootState) => state.dialog;

export const selectDialogState = createSelector(
  selectDialogRoot,
  state => state,
);

export const { openDialog, closeDialog } = dialogSlice.actions;
