import { useState } from 'react';

type THoverType = 'restaked' | 'nonRestaked';

interface IUseRestakedRatioHovers {
  isRestakedHovered: boolean;
  isNonRestakedHovered: boolean;
  onRestakedMouseOver: VoidFunction;
  onRestakedMouseOut: VoidFunction;
  onNonRestakedMouseOver: VoidFunction;
  onNonRestakedMouseOut: VoidFunction;
}

export const useRestakedRatioHovers = (): IUseRestakedRatioHovers => {
  const [hovered, setHovered] = useState<THoverType | false>(false);

  const onRestakedMouseOver = () => {
    setHovered('restaked');
  };

  const onRestakedMouseOut = () => {
    setHovered(false);
  };

  const onNonRestakedMouseOver = () => {
    setHovered('nonRestaked');
  };

  const onNonRestakedMouseOut = () => {
    setHovered(false);
  };

  const isRestakedHovered = hovered === 'restaked';
  const isNonRestakedHovered = hovered === 'nonRestaked';

  return {
    isRestakedHovered,
    isNonRestakedHovered,
    onRestakedMouseOver,
    onRestakedMouseOut,
    onNonRestakedMouseOver,
    onNonRestakedMouseOut,
  };
};
