import { useEffect, useCallback, useRef } from 'react';

interface GameActions {
  moveLeft: () => void;
  moveRight: () => void;
  moveDown: () => void;
  hardDrop: () => void;
  rotateCW: () => void;
  rotateCCW: () => void;
  holdPiece: () => void;
  togglePause: () => void;
  startGame: () => void;
}

interface UseInputHandlerProps {
  actions: GameActions;
  isPlaying: boolean;
  isGameOver: boolean;
}

export const useInputHandler = ({ actions, isPlaying, isGameOver }: UseInputHandlerProps) => {
  const keyRepeatRef = useRef<{ [key: string]: number }>({});
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const lastTapRef = useRef<number>(0);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.repeat && !['ArrowLeft', 'ArrowRight', 'ArrowDown'].includes(e.key)) {
        return;
      }

      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          actions.moveLeft();
          break;
        case 'ArrowRight':
          e.preventDefault();
          actions.moveRight();
          break;
        case 'ArrowDown':
          e.preventDefault();
          actions.moveDown();
          break;
        case 'ArrowUp':
          e.preventDefault();
          actions.rotateCW();
          break;
        case ' ':
          e.preventDefault();
          if (isPlaying && !isGameOver) {
            actions.hardDrop();
          }
          break;
        case 'z':
        case 'Z':
          e.preventDefault();
          actions.rotateCCW();
          break;
        case 'c':
        case 'C':
        case 'Shift':
          e.preventDefault();
          actions.holdPiece();
          break;
        case 'p':
        case 'P':
        case 'Escape':
          e.preventDefault();
          if (isPlaying && !isGameOver) {
            actions.togglePause();
          }
          break;
        case 'Enter':
          e.preventDefault();
          if (!isPlaying || isGameOver) {
            actions.startGame();
          }
          break;
      }
    },
    [actions, isPlaying, isGameOver]
  );

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    if (keyRepeatRef.current[e.key]) {
      clearInterval(keyRepeatRef.current[e.key]);
      delete keyRepeatRef.current[e.key];
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      Object.values(keyRepeatRef.current).forEach((id) => clearInterval(id as number));
    };
  }, [handleKeyDown, handleKeyUp]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now(),
    };
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (!touchStartRef.current) return;

      const touch = e.changedTouches[0];
      const deltaX = touch.clientX - touchStartRef.current.x;
      const deltaY = touch.clientY - touchStartRef.current.y;
      const deltaTime = Date.now() - touchStartRef.current.time;
      const now = Date.now();

      const minSwipeDistance = 30;
      const maxSwipeTime = 300;

      if (Math.abs(deltaX) < minSwipeDistance && Math.abs(deltaY) < minSwipeDistance) {
        if (now - lastTapRef.current < 300) {
          actions.rotateCCW();
        } else {
          actions.rotateCW();
        }
        lastTapRef.current = now;
      } else if (deltaTime < maxSwipeTime) {
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
          if (deltaX > minSwipeDistance) {
            actions.moveRight();
          } else if (deltaX < -minSwipeDistance) {
            actions.moveLeft();
          }
        } else {
          if (deltaY > minSwipeDistance * 2) {
            actions.hardDrop();
          } else if (deltaY > minSwipeDistance) {
            actions.moveDown();
          } else if (deltaY < -minSwipeDistance) {
            actions.holdPiece();
          }
        }
      }

      touchStartRef.current = null;
    },
    [actions]
  );

  return {
    handleTouchStart,
    handleTouchEnd,
  };
};
