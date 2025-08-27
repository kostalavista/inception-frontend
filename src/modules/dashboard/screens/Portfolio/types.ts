export const OSortKey = {
  lrtApr: 'lrtApr',
  lrtBalance: 'lrtBalance',
} as const;

export type TSortKey = (typeof OSortKey)[keyof typeof OSortKey];
export type TSortOrder = 'asc' | 'desc';
