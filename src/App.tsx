import { useTetrisGame } from './hooks/useTetrisGame';
import { useGameTimer } from './hooks/useGameTimer';
import { useInputHandler } from './hooks/useInputHandler';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { Board } from './components/Board';
import { Sidebar } from './components/Sidebar';
import { Controls } from './components/Controls';
import { GameOverlay } from './components/GameOverlay';
import './App.css';

function App() {
  const { theme, toggleTheme } = useTheme();
  const { state, actions } = useTetrisGame();

  useGameTimer({
    level: state.level,
    isPlaying: state.isPlaying,
    isPaused: state.isPaused,
    onTick: actions.tick,
  });

  const { handleTouchStart, handleTouchEnd } = useInputHandler({
    actions,
    isPlaying: state.isPlaying,
    isGameOver: state.isGameOver,
  });

  return (
    <div className="app">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main
        className="game-container"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="game-layout">
          <div className="sidebar-mobile">
            <Sidebar
              score={state.score}
              lines={state.lines}
              level={state.level}
              nextPieces={state.nextPieces}
              heldPiece={state.heldPiece}
              canHold={state.canHold}
            />
          </div>

          <div className="board-wrapper">
            <Board board={state.board} currentPiece={state.currentPiece} />
            <Controls
              onMoveLeft={actions.moveLeft}
              onMoveRight={actions.moveRight}
              onMoveDown={actions.moveDown}
              onHardDrop={actions.hardDrop}
              onRotateCW={actions.rotateCW}
              onRotateCCW={actions.rotateCCW}
              onHold={actions.holdPiece}
              onPause={actions.togglePause}
              isPlaying={state.isPlaying}
              isPaused={state.isPaused}
            />
          </div>

          <div className="sidebar-desktop">
            <Sidebar
              score={state.score}
              lines={state.lines}
              level={state.level}
              nextPieces={state.nextPieces}
              heldPiece={state.heldPiece}
              canHold={state.canHold}
            />
          </div>
        </div>
      </main>

      <GameOverlay
        isPlaying={state.isPlaying}
        isPaused={state.isPaused}
        isGameOver={state.isGameOver}
        score={state.score}
        onStart={actions.startGame}
        onResume={actions.resumeGame}
      />
    </div>
  );
}

export default App;
