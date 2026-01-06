import { memo, useCallback } from 'react';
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
    const handleButton = useCallback(
      (action: () => void) => (e: React.MouseEvent | React.TouchEvent) => {
        e.stopPropagation();
        e.preventDefault();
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
            onTouchStart={handleButton(onRotateCCW)}
            onClick={handleButton(onRotateCCW)}
            aria-label="Rotate counterclockwise"
          >
            ↺
          </button>
          <button
            className="control-btn"
            onTouchStart={handleButton(onHardDrop)}
            onClick={handleButton(onHardDrop)}
            aria-label="Hard drop"
          >
            ⏬
          </button>
          <button
            className="control-btn control-btn-secondary"
            onTouchStart={handleButton(onRotateCW)}
            onClick={handleButton(onRotateCW)}
            aria-label="Rotate clockwise"
          >
            ↻
          </button>
        </div>
        <div className="controls-row">
          <button
            className="control-btn"
            onTouchStart={handleButton(onMoveLeft)}
            onClick={handleButton(onMoveLeft)}
            aria-label="Move left"
          >
            ◀
          </button>
          <button
            className="control-btn"
            onTouchStart={handleButton(onMoveDown)}
            onClick={handleButton(onMoveDown)}
            aria-label="Soft drop"
          >
            ▼
          </button>
          <button
            className="control-btn"
            onTouchStart={handleButton(onMoveRight)}
            onClick={handleButton(onMoveRight)}
            aria-label="Move right"
          >
            ▶
          </button>
        </div>
        <div className="controls-row">
          <button
            className="control-btn control-btn-wide"
            onTouchStart={handleButton(onHold)}
            onClick={handleButton(onHold)}
            aria-label="Hold piece"
          >
            Hold
          </button>
          <button
            className="control-btn control-btn-wide"
            onTouchStart={handleButton(onPause)}
            onClick={handleButton(onPause)}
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
