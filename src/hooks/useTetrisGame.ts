import { useCallback, useReducer } from 'react';
import { GameState, GameAction } from '../types/tetris';
import {
  createEmptyBoard,
  createTetromino,
  fillNextPieces,
  resetBag,
  movePiece,
  rotatePiece,
  hardDrop,
  lockPiece,
  clearLines,
  calculateScore,
  isValidPosition,
  canSpawnPiece,
} from '../utils/gameLogic';
import { LINES_PER_LEVEL, SCORE_VALUES } from '../utils/constants';

const initialState: GameState = {
  board: createEmptyBoard(),
  currentPiece: null,
  nextPieces: [],
  heldPiece: null,
  canHold: true,
  score: 0,
  lines: 0,
  level: 1,
  isPlaying: false,
  isPaused: false,
  isGameOver: false,
};

const spawnNextPiece = (state: GameState): GameState => {
  const [nextType, ...remainingPieces] = state.nextPieces;
  const newNextPieces = fillNextPieces(remainingPieces);
  
  if (!canSpawnPiece(state.board, nextType)) {
    return {
      ...state,
      isPlaying: false,
      isGameOver: true,
    };
  }

  return {
    ...state,
    currentPiece: createTetromino(nextType),
    nextPieces: newNextPieces,
    canHold: true,
  };
};

const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'START_GAME': {
      resetBag();
      const nextPieces = fillNextPieces([]);
      const [firstPiece, ...remaining] = nextPieces;
      return {
        ...initialState,
        board: createEmptyBoard(),
        currentPiece: createTetromino(firstPiece),
        nextPieces: fillNextPieces(remaining),
        isPlaying: true,
        isPaused: false,
        isGameOver: false,
      };
    }

    case 'PAUSE_GAME':
      return { ...state, isPaused: true };

    case 'RESUME_GAME':
      return { ...state, isPaused: false };

    case 'MOVE_LEFT': {
      if (!state.currentPiece || !state.isPlaying || state.isPaused) return state;
      const newPiece = movePiece(state.board, state.currentPiece, -1, 0);
      return newPiece ? { ...state, currentPiece: newPiece } : state;
    }

    case 'MOVE_RIGHT': {
      if (!state.currentPiece || !state.isPlaying || state.isPaused) return state;
      const newPiece = movePiece(state.board, state.currentPiece, 1, 0);
      return newPiece ? { ...state, currentPiece: newPiece } : state;
    }

    case 'MOVE_DOWN': {
      if (!state.currentPiece || !state.isPlaying || state.isPaused) return state;
      const newPiece = movePiece(state.board, state.currentPiece, 0, 1);
      if (newPiece) {
        return {
          ...state,
          currentPiece: newPiece,
          score: state.score + SCORE_VALUES.softDrop,
        };
      }
      const lockedBoard = lockPiece(state.board, state.currentPiece);
      const { board: clearedBoard, linesCleared } = clearLines(lockedBoard);
      const newLines = state.lines + linesCleared;
      const newLevel = Math.floor(newLines / LINES_PER_LEVEL) + 1;
      const newScore = state.score + calculateScore(linesCleared, state.level);

      return spawnNextPiece({
        ...state,
        board: clearedBoard,
        score: newScore,
        lines: newLines,
        level: newLevel,
      });
    }

    case 'HARD_DROP': {
      if (!state.currentPiece || !state.isPlaying || state.isPaused) return state;
      const { piece: droppedPiece, distance } = hardDrop(state.board, state.currentPiece);
      const lockedBoard = lockPiece(state.board, droppedPiece);
      const { board: clearedBoard, linesCleared } = clearLines(lockedBoard);
      const newLines = state.lines + linesCleared;
      const newLevel = Math.floor(newLines / LINES_PER_LEVEL) + 1;
      const newScore =
        state.score +
        distance * SCORE_VALUES.hardDrop +
        calculateScore(linesCleared, state.level);

      return spawnNextPiece({
        ...state,
        board: clearedBoard,
        score: newScore,
        lines: newLines,
        level: newLevel,
      });
    }

    case 'ROTATE_CW': {
      if (!state.currentPiece || !state.isPlaying || state.isPaused) return state;
      const newPiece = rotatePiece(state.board, state.currentPiece, 1);
      return newPiece ? { ...state, currentPiece: newPiece } : state;
    }

    case 'ROTATE_CCW': {
      if (!state.currentPiece || !state.isPlaying || state.isPaused) return state;
      const newPiece = rotatePiece(state.board, state.currentPiece, -1);
      return newPiece ? { ...state, currentPiece: newPiece } : state;
    }

    case 'HOLD_PIECE': {
      if (!state.currentPiece || !state.isPlaying || state.isPaused || !state.canHold) {
        return state;
      }
      const currentType = state.currentPiece.type;
      if (state.heldPiece) {
        const newPiece = createTetromino(state.heldPiece);
        if (!isValidPosition(state.board, newPiece)) {
          return state;
        }
        return {
          ...state,
          currentPiece: newPiece,
          heldPiece: currentType,
          canHold: false,
        };
      } else {
        return spawnNextPiece({
          ...state,
          heldPiece: currentType,
          canHold: false,
        });
      }
    }

    case 'TICK': {
      if (!state.currentPiece || !state.isPlaying || state.isPaused) return state;
      const newPiece = movePiece(state.board, state.currentPiece, 0, 1);
      if (newPiece) {
        return { ...state, currentPiece: newPiece };
      }
      const lockedBoard = lockPiece(state.board, state.currentPiece);
      const { board: clearedBoard, linesCleared } = clearLines(lockedBoard);
      const newLines = state.lines + linesCleared;
      const newLevel = Math.floor(newLines / LINES_PER_LEVEL) + 1;
      const newScore = state.score + calculateScore(linesCleared, state.level);

      return spawnNextPiece({
        ...state,
        board: clearedBoard,
        score: newScore,
        lines: newLines,
        level: newLevel,
      });
    }

    case 'GAME_OVER':
      return { ...state, isPlaying: false, isGameOver: true };

    default:
      return state;
  }
};

export const useTetrisGame = () => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const startGame = useCallback(() => dispatch({ type: 'START_GAME' }), []);
  const pauseGame = useCallback(() => dispatch({ type: 'PAUSE_GAME' }), []);
  const resumeGame = useCallback(() => dispatch({ type: 'RESUME_GAME' }), []);
  const moveLeft = useCallback(() => dispatch({ type: 'MOVE_LEFT' }), []);
  const moveRight = useCallback(() => dispatch({ type: 'MOVE_RIGHT' }), []);
  const moveDown = useCallback(() => dispatch({ type: 'MOVE_DOWN' }), []);
  const hardDropAction = useCallback(() => dispatch({ type: 'HARD_DROP' }), []);
  const rotateCW = useCallback(() => dispatch({ type: 'ROTATE_CW' }), []);
  const rotateCCW = useCallback(() => dispatch({ type: 'ROTATE_CCW' }), []);
  const holdPiece = useCallback(() => dispatch({ type: 'HOLD_PIECE' }), []);
  const tick = useCallback(() => dispatch({ type: 'TICK' }), []);
  const togglePause = useCallback(() => {
    if (state.isPaused) {
      dispatch({ type: 'RESUME_GAME' });
    } else {
      dispatch({ type: 'PAUSE_GAME' });
    }
  }, [state.isPaused]);

  return {
    state,
    actions: {
      startGame,
      pauseGame,
      resumeGame,
      togglePause,
      moveLeft,
      moveRight,
      moveDown,
      hardDrop: hardDropAction,
      rotateCW,
      rotateCCW,
      holdPiece,
      tick,
    },
  };
};
