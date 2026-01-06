import { memo } from 'react';
import './GameOverlay.css';

interface GameOverlayProps {
  isPlaying: boolean;
  isPaused: boolean;
  isGameOver: boolean;
  score: number;
  onStart: () => void;
  onResume: () => void;
}

export const GameOverlay = memo(
  ({ isPlaying, isPaused, isGameOver, score, onStart, onResume }: GameOverlayProps) => {
    if (isPlaying && !isPaused && !isGameOver) return null;

    return (
      <div className="game-overlay">
        <div className="overlay-content">
          {isGameOver && (
            <>
              <h2 className="overlay-title game-over">Game Over</h2>
              <p className="overlay-score">Final Score: {score.toLocaleString()}</p>
              <button className="overlay-button" onClick={onStart}>
                Play Again
              </button>
            </>
          )}

          {isPaused && !isGameOver && (
            <>
              <h2 className="overlay-title">Paused</h2>
              <button className="overlay-button" onClick={onResume}>
                Resume
              </button>
              <p className="overlay-hint">Press P or ESC to resume</p>
            </>
          )}

          {!isPlaying && !isGameOver && (
            <>
              <h2 className="overlay-title">Blocks Tech Task</h2>
              <p className="overlay-subtitle">Tokyo Night Edition</p>
              <button className="overlay-button" onClick={onStart}>
                Start Game
              </button>
              <div className="controls-info">
                <h3>Controls</h3>
                <div className="controls-grid">
                  <div className="control-item">
                    <span className="key">← →</span>
                    <span>Move</span>
                  </div>
                  <div className="control-item">
                    <span className="key">↓</span>
                    <span>Soft Drop</span>
                  </div>
                  <div className="control-item">
                    <span className="key">↑</span>
                    <span>Rotate CW</span>
                  </div>
                  <div className="control-item">
                    <span className="key">Z</span>
                    <span>Rotate CCW</span>
                  </div>
                  <div className="control-item">
                    <span className="key">Space</span>
                    <span>Hard Drop</span>
                  </div>
                  <div className="control-item">
                    <span className="key">C / Shift</span>
                    <span>Hold</span>
                  </div>
                  <div className="control-item">
                    <span className="key">P / ESC</span>
                    <span>Pause</span>
                  </div>
                </div>
                <p className="touch-hint">On mobile: Swipe to move, tap to rotate</p>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }
);

GameOverlay.displayName = 'GameOverlay';
