import { Theme, ThemeColors } from '../types/tetris';

export const tokyoNightDark: ThemeColors = {
  background: '#1a1b26',
  backgroundAlt: '#24283b',
  foreground: '#1f2335',
  text: '#a9b1d6',
  textMuted: '#565f89',
  border: '#414868',
  accent: '#7aa2f7',
  cell: {
    empty: '#414868',
    I: '#7aa2f7',
    O: '#e0af68',
    T: '#bb9af7',
    S: '#9ece6a',
    Z: '#f7768e',
    J: '#7dcfff',
    L: '#ff9e64',
  },
};

export const tokyoNightLight: ThemeColors = {
  background: '#d6d8df',
  backgroundAlt: '#e6e7ed',
  foreground: '#d6d8df',
  text: '#343b59',
  textMuted: '#707280',
  border: '#c1c2c7',
  accent: '#2959aa',
  cell: {
    empty: '#c1c2c7',
    I: '#2959aa',
    O: '#8f5e15',
    T: '#5a3e8e',
    S: '#33635c',
    Z: '#942f2f',
    J: '#006c86',
    L: '#965027',
  },
};

export const getThemeColors = (theme: Theme): ThemeColors => {
  return theme === 'dark' ? tokyoNightDark : tokyoNightLight;
};

export const applyTheme = (theme: Theme): void => {
  const colors = getThemeColors(theme);
  const root = document.documentElement;

  root.style.setProperty('--color-background', colors.background);
  root.style.setProperty('--color-background-alt', colors.backgroundAlt);
  root.style.setProperty('--color-foreground', colors.foreground);
  root.style.setProperty('--color-text', colors.text);
  root.style.setProperty('--color-text-muted', colors.textMuted);
  root.style.setProperty('--color-border', colors.border);
  root.style.setProperty('--color-accent', colors.accent);
  root.style.setProperty('--color-cell-empty', colors.cell.empty);
  root.style.setProperty('--color-cell-I', colors.cell.I);
  root.style.setProperty('--color-cell-O', colors.cell.O);
  root.style.setProperty('--color-cell-T', colors.cell.T);
  root.style.setProperty('--color-cell-S', colors.cell.S);
  root.style.setProperty('--color-cell-Z', colors.cell.Z);
  root.style.setProperty('--color-cell-J', colors.cell.J);
  root.style.setProperty('--color-cell-L', colors.cell.L);

  root.setAttribute('data-theme', theme);
};
