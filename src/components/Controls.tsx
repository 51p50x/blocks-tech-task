import { memo, useCallback, useRef } from 'react';
import './Controls.css';

interface ControlsProps {
  onMoveLeft: () => void;
  onMoveRight: () => void;
  onMoveDown: () => void;
  onHardDrop: () => void;
  onRotateCW: () => void;
  onRotateCCW: () => void;
  onHold: () => void;
  onPause: () => void;
  isPlaying: boolean;
  isPaused: boolean;
}

export const Controls = memo(
  ({
    onMoveLeft,
    onMoveRight,
    onMoveDown,
    onHardDrop,
    onRotateCW,
    onRotateCCW,
    onHold,
    onPause,
    isPlaying,
    isPaused,
  }: ControlsProps) => {
    const touchedRef = useRef(false);

    const handleTouch = useCallback(
      (action: () => void) => (e: React.TouchEvent) => {
        e.stopPropagation();
        e.preventDefault();
        touchedRef.current = true;
        action();
        setTimeout(() => {
          touchedRef.current = false;
        }, 300);
      },
      []
    );

    const handleClick = useCallback(
      (action: () => void) => (e: React.MouseEvent) => {
        e.stopPropagation();
        if (touchedRef.current) return;
        action();
      },
      []
    );

    if (!isPlaying) return null;

    return (
      <div className="controls">
        <div className="controls-row">
          <button
            className="control-btn control-btn-secondary"
            onTouchStart={handleTouch(onRotateCCW)}
            onClick={handleClick(onRotateCCW)}
            aria-label="Rotate counterclockwise"
          >
            ↺
          </button>
          <button
            className="control-btn"
            onTouchStart={handleTouch(onHardDrop)}
            onClick={handleClick(onHardDrop)}
            aria-label="Hard drop"
          >
            ⏬
          </button>
          <button
            className="control-btn control-btn-secondary"
            onTouchStart={handleTouch(onRotateCW)}
            onClick={handleClick(onRotateCW)}
            aria-label="Rotate clockwise"
          >
            ↻
          </button>
        </div>
        <div className="controls-row">
          <button
            className="control-btn"
            onTouchStart={handleTouch(onMoveLeft)}
            onClick={handleClick(onMoveLeft)}
            aria-label="Move left"
          >
            ◀
          </button>
          <button
            className="control-btn"
            onTouchStart={handleTouch(onMoveDown)}
            onClick={handleClick(onMoveDown)}
            aria-label="Soft drop"
          >
            ▼
          </button>
          <button
            className="control-btn"
            onTouchStart={handleTouch(onMoveRight)}
            onClick={handleClick(onMoveRight)}
            aria-label="Move right"
          >
            ▶
          </button>
        </div>
        <div className="controls-row">
          <button
            className="control-btn control-btn-wide"
            onTouchStart={handleTouch(onHold)}
            onClick={handleClick(onHold)}
            aria-label="Hold piece"
          >
            Hold
          </button>
          <button
            className="control-btn control-btn-wide"
            onTouchStart={handleTouch(onPause)}
            onClick={handleClick(onPause)}
            aria-label={isPaused ? 'Resume' : 'Pause'}
          >
            {isPaused ? '▶' : '⏸'}
          </button>
        </div>
      </div>
    );
  }
);

Controls.displayName = 'Controls';
