import { useEffect, useRef } from 'react';
import { getDropDelay } from '../utils/constants';

interface UseGameTimerProps {
  level: number;
  isPlaying: boolean;
  isPaused: boolean;
  onTick: () => void;
}

export const useGameTimer = ({ level, isPlaying, isPaused, onTick }: UseGameTimerProps) => {
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPlaying && !isPaused) {
      const delay = getDropDelay(level);
      timerRef.current = window.setInterval(onTick, delay);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [level, isPlaying, isPaused, onTick]);

  return timerRef;
};
