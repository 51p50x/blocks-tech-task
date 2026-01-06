# Blocks Tech Task

A fully responsive block stacking game built with React, TypeScript, and Vite.

## Features

- **Complete Gameplay**: Standard 10x20 board with all 7 tetrominoes
- **7-Bag Randomizer**: Fair piece distribution to prevent droughts
- **Hold Queue**: Store a piece for later use
- **Next Piece Preview**: See the upcoming 5 pieces
- **Ghost Piece**: Preview where your piece will land
- **Level Progression**: Speed increases every 10 lines
- **Scoring System**: Single (100), Double (300), Triple (500), Quad (800) × level

## Controls

### Desktop
| Key | Action |
|-----|--------|
| ← → | Move left/right |
| ↓ | Soft drop |
| ↑ | Rotate clockwise |
| Z | Rotate counter-clockwise |
| Space | Hard drop |
| C / Shift | Hold piece |
| P / ESC | Pause |

### Mobile/Touch
- **Swipe left/right**: Move piece
- **Swipe down**: Soft drop
- **Long swipe down**: Hard drop
- **Swipe up**: Hold piece
- **Tap**: Rotate clockwise
- **Double tap**: Rotate counter-clockwise
- **On-screen buttons**: All controls available

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Zephyr Cloud** for deployment
- **CSS Variables** for theming
- **Custom Hooks** for game logic separation

## Project Structure

```
src/
├── components/     # React components
│   ├── Board.tsx
│   ├── Cell.tsx
│   ├── Controls.tsx
│   ├── GameOverlay.tsx
│   ├── Navbar.tsx
│   ├── PiecePreview.tsx
│   └── Sidebar.tsx
├── hooks/          # Custom React hooks
│   ├── useGameTimer.ts
│   ├── useInputHandler.ts
│   ├── useTetrisGame.ts
│   └── useTheme.ts
├── types/          # TypeScript types
│   └── tetris.ts
├── utils/          # Game logic utilities
│   ├── constants.ts
│   ├── gameLogic.ts
│   └── theme.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment with Zephyr Cloud

This project is configured with Zephyr Cloud for easy deployment:

```bash
npm run build
```

The build will automatically deploy to Zephyr Cloud and provide you with deployment URLs.

## Tokyo Night Theme

The game features the Tokyo Night color scheme:

### Dark Mode (Storm)
- Background: `#1a1b26`
- Accent: `#7aa2f7` (blue)

### Light Mode
- Background: `#d6d8df`
- Accent: `#2959aa` (blue)

### Tetromino Colors
- **I**: Blue (`#7aa2f7`)
- **O**: Yellow (`#e0af68`)
- **T**: Purple (`#bb9af7`)
- **S**: Green (`#9ece6a`)
- **Z**: Red (`#f7768e`)
- **J**: Cyan (`#7dcfff`)
- **L**: Orange (`#ff9e64`)

## License

MIT
