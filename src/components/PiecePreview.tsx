import { memo } from 'react';
import { TetrominoType } from '../types/tetris';
import { TETROMINO_SHAPES } from '../utils/constants';
import './PiecePreview.css';

interface PiecePreviewProps {
  type: TetrominoType | null;
  size?: 'small' | 'normal';
}

export const PiecePreview = memo(({ type, size = 'normal' }: PiecePreviewProps) => {
  if (!type) {
    return (
      <div className={`piece-preview piece-preview-${size} piece-preview-empty`}>
        <div className="piece-preview-grid piece-preview-grid-empty" />
      </div>
    );
  }

  const shape = TETROMINO_SHAPES[type][0];
  const rows = shape.length;
  const cols = shape[0].length;

  return (
    <div className={`piece-preview piece-preview-${size}`}>
      <div
        className="piece-preview-grid"
        style={{
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
        }}
      >
        {shape.map((row, y) =>
          row.map((cell, x) => (
            <div
              key={`${y}-${x}`}
              className={`piece-preview-cell ${cell ? `cell-${type}` : ''}`}
            />
          ))
        )}
      </div>
    </div>
  );
});

PiecePreview.displayName = 'PiecePreview';
