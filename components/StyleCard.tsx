import React from 'react';
import { PosterStyle } from '../types';

interface StyleCardProps {
  styleData: PosterStyle;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const StyleCard: React.FC<StyleCardProps> = ({ styleData, isSelected, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(styleData.id)}
      className={`
        relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 text-center h-32 w-full
        ${isSelected 
          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-md' 
          : 'border-gray-200 bg-white text-gray-600 hover:border-emerald-200 hover:bg-gray-50'
        }
      `}
    >
      <div className="text-2xl mb-2">{styleData.icon}</div>
      <div className="font-bold text-sm">{styleData.name}</div>
      <div className="text-xs text-gray-400 mt-1 line-clamp-1">{styleData.description}</div>
      
      {isSelected && (
        <div className="absolute top-2 right-2 w-3 h-3 bg-emerald-500 rounded-full"></div>
      )}
    </button>
  );
};

export default StyleCard;
