export const OSortKey = {
  firstRegistered: 'firstRegistered',
  totalPoints: 'totalPoints',
  myPoints: 'myPoints',
} as const;

export type TSortKey = (typeof OSortKey)[keyof typeof OSortKey];
export type TSortOrder = 'asc' | 'desc';
