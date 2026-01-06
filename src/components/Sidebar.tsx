import { memo } from 'react';
import { TetrominoType } from '../types/tetris';
import { PiecePreview } from './PiecePreview';
import { PREVIEW_COUNT } from '../utils/constants';
import './Sidebar.css';

interface SidebarProps {
  score: number;
  lines: number;
  level: number;
  nextPieces: TetrominoType[];
  heldPiece: TetrominoType | null;
  canHold: boolean;
}

export const Sidebar = memo(
  ({ score, lines, level, nextPieces, heldPiece, canHold }: SidebarProps) => {
    return (
      <div className="sidebar">
        <div className="sidebar-section">
          <h3 className="sidebar-title">Hold</h3>
          <div className={`hold-container ${!canHold ? 'hold-disabled' : ''}`}>
            <PiecePreview type={heldPiece} />
          </div>
        </div>

        <div className="sidebar-section">
          <h3 className="sidebar-title">Next</h3>
          <div className="next-container">
            {nextPieces.slice(0, PREVIEW_COUNT).map((piece, index) => (
              <PiecePreview
                key={index}
                type={piece}
                size={index === 0 ? 'normal' : 'small'}
              />
            ))}
          </div>
        </div>

        <div className="sidebar-section stats-section">
          <div className="stat">
            <span className="stat-label">Score</span>
            <span className="stat-value">{score.toLocaleString()}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Lines</span>
            <span className="stat-value">{lines}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Level</span>
            <span className="stat-value">{level}</span>
          </div>
        </div>
      </div>
    );
  }
);

Sidebar.displayName = 'Sidebar';
