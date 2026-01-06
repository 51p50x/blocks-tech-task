import { memo } from 'react';
import { Board as BoardType, Tetromino } from '../types/tetris';
import { getBoardWithPiece, getGhostPosition } from '../utils/gameLogic';
import { Cell } from './Cell';
import './Board.css';

interface BoardProps {
  board: BoardType;
  currentPiece: Tetromino | null;
}

export const Board = memo(({ board, currentPiece }: BoardProps) => {
  const ghostY = currentPiece ? getGhostPosition(board, currentPiece) : undefined;
  const displayBoard = getBoardWithPiece(board, currentPiece, ghostY);

  return (
    <div className="board-container">
      <div className="board">
        {displayBoard.map((row, y) =>
          row.map((cell, x) => <Cell key={`${y}-${x}`} value={cell} />)
        )}
      </div>
    </div>
  );
});

Board.displayName = 'Board';
