import React from 'react';
import { Card as CardType } from '../types/poker';
import { SUIT_SYMBOLS, SUIT_COLORS, formatCard } from '../utils/cardUtils';

interface CardProps {
  card?: CardType;
  isSelected?: boolean;
  onClick?: () => void;
  className?: string;
  showBack?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  card, 
  isSelected = false, 
  onClick, 
  className = '',
  showBack = false 
}) => {
  if (showBack || !card) {
    return (
      <div 
        className={`
          w-16 h-24 bg-gradient-to-br from-blue-800 to-blue-900 
          border-2 border-gray-300 rounded-lg shadow-lg 
          flex items-center justify-center cursor-pointer
          hover:shadow-xl transition-all duration-200
          ${className}
        `}
        onClick={onClick}
      >
        <div className="text-white text-xs font-bold opacity-80">
          🂠
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`
        w-16 h-24 bg-white border-2 rounded-lg shadow-lg 
        flex flex-col items-center justify-between p-1 cursor-pointer
        hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1
        ${isSelected ? 'border-yellow-400 ring-2 ring-yellow-400 bg-yellow-50' : 'border-gray-300'}
        ${className}
      `}
      onClick={onClick}
    >
      <div className={`text-lg font-bold ${SUIT_COLORS[card.suit]}`}>
        {card.rank}
      </div>
      <div className={`text-2xl ${SUIT_COLORS[card.suit]}`}>
        {SUIT_SYMBOLS[card.suit]}
      </div>
      <div className={`text-lg font-bold ${SUIT_COLORS[card.suit]} transform rotate-180`}>
        {card.rank}
      </div>
    </div>
  );
};