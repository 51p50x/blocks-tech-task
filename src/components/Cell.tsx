import { memo } from 'react';
import { CellValue } from '../types/tetris';
import './Cell.css';

interface CellProps {
  value: CellValue | 'ghost';
}

export const Cell = memo(({ value }: CellProps) => {
  const getCellClass = () => {
    if (value === null) return 'cell cell-empty';
    if (value === 'ghost') return 'cell cell-ghost';
    return `cell cell-${value}`;
  };

  return <div className={getCellClass()} />;
});

Cell.displayName = 'Cell';
