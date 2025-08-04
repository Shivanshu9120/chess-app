import React, { useState } from 'react';

interface PlayerNamesProps {
  whiteName: string;
  blackName: string;
  onSetNames: (white: string, black: string) => void;
}

/**
 * PlayerNames component for setting player names
 * Allows players to customize their names for the game
 */
const PlayerNames: React.FC<PlayerNamesProps> = ({
  whiteName,
  blackName,
  onSetNames
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempWhiteName, setTempWhiteName] = useState(whiteName);
  const [tempBlackName, setTempBlackName] = useState(blackName);

  const handleSave = () => {
    onSetNames(tempWhiteName, tempBlackName);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempWhiteName(whiteName);
    setTempBlackName(blackName);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="bg-black/30 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-white/20">
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              White Player (♔)
            </label>
            <input
              type="text"
              value={tempWhiteName}
              onChange={(e) => setTempWhiteName(e.target.value)}
              className="w-full px-3 py-2 border border-white/30 rounded-lg 
                         bg-black/20 text-white backdrop-blur-sm
                         focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
              placeholder="Enter white player name"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Black Player (♔)
            </label>
            <input
              type="text"
              value={tempBlackName}
              onChange={(e) => setTempBlackName(e.target.value)}
              className="w-full px-3 py-2 border border-white/30 rounded-lg 
                         bg-black/20 text-white backdrop-blur-sm
                         focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
              placeholder="Enter black player name"
            />
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black/30 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-white/20">
      <div className="flex items-center justify-end mb-4">
        <button
          onClick={() => setIsEditing(true)}
          className="text-sm text-blue-400 hover:text-blue-300 transition-colors duration-200"
        >
          Edit
        </button>
      </div>
      
      <div className="space-y-3 text-sm text-gray-300">
        <div className="flex items-center justify-between">
          <span className="flex items-center">
            <span className="text-white mr-2">♔</span>
            <strong>White:</strong>
          </span>
          <span className="text-white">{whiteName}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center">
            <span className="text-gray-800 mr-2">♔</span>
            <strong>Black:</strong>
          </span>
          <span className="text-white">{blackName}</span>
        </div>
      </div>
    </div>
  );
};

export default PlayerNames; 