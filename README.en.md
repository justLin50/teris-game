# Teris Game

A classic Tetris game implemented using TypeScript and Canvas.

## Project Overview

Teris Game is a complete implementation of the Tetris game, with frontend logic written in TypeScript and rendered via HTML5 Canvas. Players can control the movement, rotation, and falling of blocks using the keyboard, with the goal of clearing rows to earn points.

## Features

- 🎮 Classic Tetris gameplay
- 🏆 Score system
- 📦 Next block preview
- ⌨️ Keyboard controls (arrow keys for movement/rotation)
- 💾 Game state saving

## Technology Stack

- **Language**: TypeScript
- **Build Tool**: Webpack
- **Rendering**: HTML5 Canvas

## Quick Start

### Install Dependencies

```bash
npm install
```

### Development Mode

```bash
npm run dev
```

### Build Production Version

```bash
npm run build
```

## Controls

- **← →**: Move block left/right
- **↑**: Rotate block
- **↓**: Accelerate descent
- **Space**: Hard drop

## Project Structure

```
├── public/
│   └── index.html      # HTML template
├── src/
│   ├── core/           # Core game logic
│   │   ├── Game.ts     # Main game class
│   │   ├── GameConfig.ts
│   │   ├── Square.ts   # Block unit
│   │   ├── SquareGroup.ts
│   │   ├── TerusRule.ts
│   │   ├── types.ts
│   │   └── viewer/     # View layer
│   └── index.ts        # Entry file
├── package.json
├── tsconfig.json
└── webpack.config.js
```

## License

MIT License