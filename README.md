# ♔ Chess Game - Professional React Application

A fully-featured, professional chess application built with modern React, TypeScript, and Tailwind CSS. This project serves as an excellent learning resource for beginners wanting to understand React development from scratch.

![Chess Game](https://img.shields.io/badge/React-18.0+-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0+-blue?style=for-the-badge&logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-5.0+-blue?style=for-the-badge&logo=vite)

## 🎯 Project Overview

This chess application demonstrates modern React development practices including:
- **Functional Components & Hooks**: Modern React patterns
- **TypeScript**: Type safety and better development experience
- **State Management**: Zustand for centralized state management
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Game Logic**: chess.js library for accurate chess rules
- **Professional UI/UX**: Glassmorphism design with smooth animations

## 🚀 Features

### Core Chess Features
- ✅ **Interactive 8x8 Chess Board**: Click-to-select piece movement
- ✅ **Legal Move Validation**: Highlights valid moves using chess.js
- ✅ **Complete Chess Rules**: All standard chess rules implemented
- ✅ **Pawn Promotion**: Modal for choosing promotion piece
- ✅ **Castling**: Special king-rook move with proper highlighting
- ✅ **Game State Management**: Check, checkmate, stalemate detection

### UI/UX Features
- ✅ **Responsive Design**: Works perfectly on all screen sizes
- ✅ **Multiple Themes**: 4 different board color schemes
- ✅ **Dark Theme**: Professional glassmorphism design
- ✅ **Smooth Animations**: Hover effects and transitions
- ✅ **Captured Pieces Display**: Horizontal strips showing captured pieces
- ✅ **Move History**: Complete game history with algebraic notation

### Game Controls
- ✅ **Player Names**: Customizable player names
- ✅ **Draw Proposals**: Request and accept/decline draws
- ✅ **Resignation**: End game by resigning
- ✅ **New Game**: Reset and start fresh games
- ✅ **Game Status**: Real-time game state display

## 📁 Project Structure

```
chess-app/
├── src/
│   ├── components/          # React components
│   │   ├── ChessBoard.tsx   # Main 8x8 chess board
│   │   ├── Square.tsx       # Individual board squares
│   │   ├── Piece.tsx        # Chess piece rendering
│   │   ├── MoveHistory.tsx  # Game move history display
│   │   ├── PlayerNames.tsx  # Player name management
│   │   ├── CapturedPieces.tsx # Captured pieces display
│   │   ├── ThemeSelector.tsx # Board theme selection
│   │   ├── GameControls.tsx # Game control buttons
│   │   ├── PromotionModal.tsx # Pawn promotion modal
│   │   └── GameResultModal.tsx # Victory/draw popup
│   ├── store/
│   │   └── useChessStore.ts # Zustand state management
│   ├── utils/
│   │   └── chessHelpers.ts  # Chess logic helper functions
│   ├── types/
│   │   └── chess.ts         # TypeScript type definitions
│   ├── App.tsx              # Main application component
│   ├── index.css            # Global styles and Tailwind
│   └── main.tsx             # Application entry point
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind CSS configuration
├── vite.config.ts           # Vite build configuration
└── README.md               # This file
```

## 🛠️ Technology Stack

### Frontend Framework
- **React 18+**: Modern functional components with hooks
- **TypeScript**: Type safety and better IDE support
- **Vite**: Fast build tool and development server

### Styling & UI
- **Tailwind CSS**: Utility-first CSS framework
- **Glassmorphism**: Modern frosted glass design
- **Responsive Design**: Mobile-first approach

### State Management & Logic
- **Zustand**: Lightweight state management
- **chess.js**: Professional chess game logic library
- **Custom Hooks**: Reusable logic encapsulation

### Development Tools
- **ESLint**: Code linting and formatting
- **TypeScript**: Static type checking
- **Vite**: Hot module replacement and fast builds

## 🚀 Getting Started

### Prerequisites
- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd chess-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)
   - The application will automatically reload when you make changes

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check

# Lint code
npm run lint
```

## 🎮 How to Play

### Basic Gameplay
1. **Select a Piece**: Click on any chess piece to select it
2. **View Legal Moves**: Valid moves will be highlighted in green
3. **Make a Move**: Click on a highlighted square to move your piece
4. **Special Moves**:
   - **Castling**: Click king to see purple castling squares
   - **Pawn Promotion**: When pawn reaches last rank, choose promotion piece
   - **En Passant**: Automatically handled by chess.js

### Game Controls
- **New Game**: Start a fresh game
- **Propose Draw**: Offer a draw to your opponent
- **Resign**: Concede the game
- **Theme Selection**: Choose from 4 different board themes
- **Player Names**: Customize player names

### Visual Indicators
- 🟢 **Green Highlights**: Legal moves
- 🟣 **Purple Highlights**: Castling moves
- 🟡 **Yellow Highlights**: Last move made
- 🔵 **Blue Highlights**: Selected piece
- ⚪ **White Strips**: Captured pieces display

## 📚 Learning Resources

### For React Beginners

This project is designed to teach React concepts progressively:

1. **Components**: Start with `Piece.tsx` and `Square.tsx` (simple components)
2. **Props**: Understand how data flows between components
3. **State**: Learn about `useState` in `PlayerNames.tsx`
4. **Custom Hooks**: Study `useChessStore.ts` for state management
5. **Complex Logic**: Explore `chessHelpers.ts` for business logic

### Key React Concepts Demonstrated

- **Functional Components**: All components use modern function syntax
- **Hooks**: `useState`, `useEffect`, custom hooks
- **Props**: Type-safe prop passing between components
- **State Management**: Centralized state with Zustand
- **Event Handling**: Click events and user interactions
- **Conditional Rendering**: Dynamic UI based on game state
- **Lists & Keys**: Rendering arrays of moves and pieces

### TypeScript Features

- **Interface Definitions**: Type-safe component props
- **Type Guards**: Runtime type checking
- **Generic Types**: Reusable type definitions
- **Import Types**: Type-only imports for better performance

## 🎨 Design System

### Color Palette
- **Primary**: Dark theme with glassmorphism effects
- **Accent**: Blue gradients for interactive elements
- **Success**: Green for valid moves
- **Warning**: Yellow for last move
- **Error**: Red for resignations

### Typography
- **Headings**: Bold, gradient text for titles
- **Body**: Clean, readable fonts for game information
- **Icons**: Unicode chess pieces with custom shadows

### Animations
- **Hover Effects**: Scale and shadow changes
- **Transitions**: Smooth 300ms duration
- **Pulse**: Animated indicators for current player
- **Glassmorphism**: Backdrop blur and transparency effects

## 🔧 Customization

### Adding New Themes
1. Add theme object to `CHESS_THEMES` array in `types/chess.ts`
2. Include `lightSquare`, `darkSquare`, and `boardBorder` classes
3. Theme will automatically appear in selector

### Modifying Game Logic
1. Edit `chessHelpers.ts` for chess-specific functions
2. Update `useChessStore.ts` for state management changes
3. Modify component logic in respective component files

### Styling Changes
1. Use Tailwind classes for quick styling
2. Add custom CSS in `index.css` for complex effects
3. Modify component className props for layout changes

## 🐛 Troubleshooting

### Common Issues

**"Module not found" errors**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**TypeScript errors**
```bash
# Check for type issues
npm run type-check
```

**Build failures**
```bash
# Clear build cache
npm run build --force
```

### Development Tips

1. **Use Browser DevTools**: Inspect elements and debug React components
2. **Check Console**: Look for errors and warnings
3. **Hot Reload**: Changes appear instantly in development
4. **TypeScript**: IDE will show type errors as you code

## 🤝 Contributing

This project is designed for learning. Feel free to:

1. **Fork the repository**
2. **Create a feature branch**
3. **Make your changes**
4. **Add tests if applicable**
5. **Submit a pull request**

### Code Style Guidelines

- Use TypeScript for all new code
- Follow existing component structure
- Add comprehensive comments for complex logic
- Use Tailwind classes for styling
- Keep components focused and single-purpose

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **chess.js**: Professional chess logic library
- **Zustand**: Lightweight state management
- **Tailwind CSS**: Utility-first CSS framework
- **React Team**: Amazing frontend framework
- **Vite**: Fast build tool and dev server

## 📞 Support

If you're learning React and have questions about this project:

1. **Read the comments**: Each component has detailed explanations
2. **Check the code**: Follow the data flow from components to store
3. **Experiment**: Try modifying components to see how they work
4. **Ask questions**: Open an issue for clarification

---

**Happy Coding! ♔♕♖♗♘♙**

*This project demonstrates modern React development practices and serves as a comprehensive learning resource for beginners and intermediate developers alike.*
