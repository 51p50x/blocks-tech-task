import { memo } from 'react';
import { Theme } from '../types/tetris';
import './Navbar.css';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export const Navbar = memo(({ theme, onToggleTheme }: NavbarProps) => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo">🎮</span>
        <h1 className="navbar-title">Blocks Tech Task</h1>
        <span className="navbar-subtitle">Tokyo Night</span>
      </div>
      <button
        className="theme-toggle"
        onClick={onToggleTheme}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      >
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
    </nav>
  );
});

Navbar.displayName = 'Navbar';
