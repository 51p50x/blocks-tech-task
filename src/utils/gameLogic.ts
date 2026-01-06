import { Board, CellValue, Position, Tetromino, TetrominoType } from '../types/tetris';
import { BOARD_HEIGHT, BOARD_WIDTH, TETROMINO_SHAPES, WALL_KICKS, PREVIEW_COUNT } from './constants';

export const createEmptyBoard = (): Board => {
  return Array.from({ length: BOARD_HEIGHT }, () =>
    Array.from({ length: BOARD_WIDTH }, () => null)
  );
};

export const createBag = (): TetrominoType[] => {
  const pieces = Object.values(TetrominoType);
  const bag: TetrominoType[] = [...pieces];
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  return bag;
};

let pieceBag: TetrominoType[] = [];

export const getNextPiece = (): TetrominoType => {
  if (pieceBag.length === 0) {
    pieceBag = createBag();
  }
  return pieceBag.pop()!;
};

export const fillNextPieces = (current: TetrominoType[]): TetrominoType[] => {
  const next = [...current];
  while (next.length < PREVIEW_COUNT + 1) {
    if (pieceBag.length === 0) {
      pieceBag = createBag();
    }
    next.push(pieceBag.pop()!);
  }
  return next;
};

export const resetBag = (): void => {
  pieceBag = [];
};

export const createTetromino = (type: TetrominoType): Tetromino => {
  const shape = TETROMINO_SHAPES[type][0];
  const width = shape[0].length;
  return {
    type,
    shape,
    position: {
      x: Math.floor((BOARD_WIDTH - width) / 2),
      y: 0,
    },
    rotation: 0,
  };
};

export const getShape = (type: TetrominoType, rotation: number): number[][] => {
  return TETROMINO_SHAPES[type][rotation % 4];
};

export const isValidPosition = (
  board: Board,
  piece: Tetromino,
  offsetX = 0,
  offsetY = 0
): boolean => {
  const shape = piece.shape;
  for (let y = 0; y < shape.length; y++) {
    for (let x = 0; x < shape[y].length; x++) {
      if (shape[y][x]) {
        const newX = piece.position.x + x + offsetX;
        const newY = piece.position.y + y + offsetY;
        if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) {
          return false;
        }
        if (newY >= 0 && board[newY][newX] !== null) {
          return false;
        }
      }
    }
  }
  return true;
};

export const movePiece = (
  board: Board,
  piece: Tetromino,
  dx: number,
  dy: number
): Tetromino | null => {
  if (isValidPosition(board, piece, dx, dy)) {
    return {
      ...piece,
      position: {
        x: piece.position.x + dx,
        y: piece.position.y + dy,
      },
    };
  }
  return null;
};

export const rotatePiece = (
  board: Board,
  piece: Tetromino,
  direction: 1 | -1
): Tetromino | null => {
  const newRotation = (piece.rotation + direction + 4) % 4;
  const newShape = getShape(piece.type, newRotation);
  const rotatedPiece: Tetromino = {
    ...piece,
    shape: newShape,
    rotation: newRotation,
  };

  const kicks = piece.type === TetrominoType.I
    ? WALL_KICKS.I[piece.rotation]
    : WALL_KICKS.normal[piece.rotation];

  for (const kick of kicks) {
    const kickDir = direction === 1 ? 1 : -1;
    const adjustedKick: Position = {
      x: kick.x * kickDir,
      y: -kick.y * kickDir,
    };
    if (isValidPosition(board, rotatedPiece, adjustedKick.x, adjustedKick.y)) {
      return {
        ...rotatedPiece,
        position: {
          x: piece.position.x + adjustedKick.x,
          y: piece.position.y + adjustedKick.y,
        },
      };
    }
  }
  return null;
};

export const hardDrop = (board: Board, piece: Tetromino): { piece: Tetromino; distance: number } => {
  let distance = 0;
  let newPiece = { ...piece };
  while (isValidPosition(board, newPiece, 0, 1)) {
    newPiece = {
      ...newPiece,
      position: { ...newPiece.position, y: newPiece.position.y + 1 },
    };
    distance++;
  }
  return { piece: newPiece, distance };
};

export const getGhostPosition = (board: Board, piece: Tetromino): number => {
  let ghostY = piece.position.y;
  while (isValidPosition(board, { ...piece, position: { ...piece.position, y: ghostY + 1 } })) {
    ghostY++;
  }
  return ghostY;
};

export const lockPiece = (board: Board, piece: Tetromino): Board => {
  const newBoard = board.map((row) => [...row]);
  const shape = piece.shape;
  for (let y = 0; y < shape.length; y++) {
    for (let x = 0; x < shape[y].length; x++) {
      if (shape[y][x]) {
        const boardY = piece.position.y + y;
        const boardX = piece.position.x + x;
        if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
          newBoard[boardY][boardX] = piece.type;
        }
      }
    }
  }
  return newBoard;
};

export const clearLines = (board: Board): { board: Board; linesCleared: number } => {
  const newBoard: Board = [];
  let linesCleared = 0;

  for (let y = 0; y < BOARD_HEIGHT; y++) {
    if (board[y].every((cell) => cell !== null)) {
      linesCleared++;
    } else {
      newBoard.push([...board[y]]);
    }
  }

  while (newBoard.length < BOARD_HEIGHT) {
    newBoard.unshift(Array(BOARD_WIDTH).fill(null));
  }

  return { board: newBoard, linesCleared };
};

export const calculateScore = (linesCleared: number, level: number): number => {
  const baseScores = [0, 100, 300, 500, 800];
  return baseScores[linesCleared] * level;
};

export const getBoardWithPiece = (
  board: Board,
  piece: Tetromino | null,
  ghostY?: number
): (CellValue | 'ghost')[][] => {
  const displayBoard: (CellValue | 'ghost')[][] = board.map((row) => [...row]);

  if (piece) {
    if (ghostY !== undefined && ghostY !== piece.position.y) {
      const shape = piece.shape;
      for (let y = 0; y < shape.length; y++) {
        for (let x = 0; x < shape[y].length; x++) {
          if (shape[y][x]) {
            const boardY = ghostY + y;
            const boardX = piece.position.x + x;
            if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
              if (displayBoard[boardY][boardX] === null) {
                displayBoard[boardY][boardX] = 'ghost';
              }
            }
          }
        }
      }
    }

    const shape = piece.shape;
    for (let y = 0; y < shape.length; y++) {
      for (let x = 0; x < shape[y].length; x++) {
        if (shape[y][x]) {
          const boardY = piece.position.y + y;
          const boardX = piece.position.x + x;
          if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
            displayBoard[boardY][boardX] = piece.type;
          }
        }
      }
    }
  }

  return displayBoard;
};

export const canSpawnPiece = (board: Board, type: TetrominoType): boolean => {
  const piece = createTetromino(type);
  return isValidPosition(board, piece);
};
