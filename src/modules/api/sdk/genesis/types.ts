export interface IRestakeEventReturnValues {
  amount: string;
  shares: string;
}

export interface IUnstakeEventReturnValues {
  amount: string;
  shares: string;
}

export interface IFlashUnstakeEventReturnValues {
  amount: string;
  shares: string;
  fee: string;
}

export interface IClaimEventReturnValues {
  value: string;
}
