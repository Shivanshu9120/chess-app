import React from 'react';
import { CHESS_THEMES } from '../types/chess';

interface ThemeSelectorProps {
  currentTheme: string;
  onThemeChange: (themeId: string) => void;
}

/**
 * ThemeSelector component for choosing chess board themes
 * Responsive horizontal strip above the board for theme selection
 */
const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  currentTheme,
  onThemeChange
}) => {
  return (
    <div className="flex justify-center items-center space-x-2 mb-6">
      <span className="text-sm font-medium text-gray-300 mr-3 hidden sm:block">
        Theme:
      </span>
      {CHESS_THEMES.map((theme) => (
        <button
          key={theme.id}
          onClick={() => onThemeChange(theme.id)}
          className={`
            px-3 py-2 rounded-xl border-2 transition-all duration-300 text-xs font-medium
            backdrop-blur-sm bg-black/20 hover:bg-black/30
            ${currentTheme === theme.id
              ? 'border-blue-400 bg-blue-500/30 text-blue-200 shadow-lg shadow-blue-500/25 animate-pulse'
              : 'border-gray-600 hover:border-gray-500 text-gray-300 hover:text-white'
            }
          `}
        >
          <div className="flex items-center space-x-2">
            <span className="hidden sm:block">{theme.name}</span>
            <div className="flex space-x-1">
              <div className={`w-4 h-4 rounded ${theme.lightSquare}`}></div>
              <div className={`w-4 h-4 rounded ${theme.darkSquare}`}></div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default ThemeSelector; 