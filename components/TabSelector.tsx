import React from 'react';
import { InputMode } from '../types';

interface TabSelectorProps {
  currentMode: InputMode;
  onModeChange: (mode: InputMode) => void;
}

export const TabSelector: React.FC<TabSelectorProps> = ({ currentMode, onModeChange }) => {
  const tabs = [
    { id: InputMode.TEXT, label: 'Da Testo', icon: '📝' },
    { id: InputMode.IMAGE, label: 'Da Immagine', icon: '🖼️' },
    { id: InputMode.LINK, label: 'Da Sito Web', icon: '🔗' },
  ];

  return (
    <div className="bg-gray-100 p-1 rounded-lg flex gap-1 mb-6">
      {tabs.map((tab) => {
        const isActive = currentMode === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onModeChange(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
              isActive
                ? 'bg-white text-blue-700 shadow-sm ring-1 ring-black/5'
                : 'text-gray-600 hover:bg-gray-200 hover:text-gray-900'
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
