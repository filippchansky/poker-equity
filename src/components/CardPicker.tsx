import React, { useState } from 'react';
import { Card as CardType, Rank, Suit } from '../types/poker';
import { RANKS, SUITS, createCardId } from '../utils/cardUtils';
import { Card } from './Card';

interface CardPickerProps {
  selectedCards: CardType[];
  onCardSelect: (card: CardType) => void;
  maxCards: number;
  title: string;
  usedCards: CardType[];
}

export const CardPicker: React.FC<CardPickerProps> = ({
  selectedCards,
  onCardSelect,
  maxCards,
  title,
  usedCards
}) => {
  const [showPicker, setShowPicker] = useState(false);

  const isCardUsed = (rank: Rank, suit: Suit): boolean => {
    const cardId = createCardId(rank, suit);
    return usedCards.some(card => card.id === cardId);
  };

  const isCardSelected = (rank: Rank, suit: Suit): boolean => {
    const cardId = createCardId(rank, suit);
    return selectedCards.some(card => card.id === cardId);
  };

  const handleCardClick = (rank: Rank, suit: Suit) => {
    if (isCardUsed(rank, suit)) return;
    
    const cardId = createCardId(rank, suit);
    const existingCard = selectedCards.find(card => card.id === cardId);
    
    if (existingCard) {
      // Убираем карту если она уже выбрана
      onCardSelect(existingCard);
    } else if (selectedCards.length < maxCards) {
      // Добавляем карту если есть место
      onCardSelect({ rank, suit, id: cardId });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <button
          onClick={() => setShowPicker(!showPicker)}
          className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
        >
          {showPicker ? 'Скрыть' : 'Выбрать карты'}
        </button>
      </div>

      {/* Выбранные карты */}
      <div className="flex gap-2 min-h-[6rem] p-3 bg-green-800 rounded-lg border-2 border-yellow-600">
        {selectedCards.map((card, index) => (
          <Card
            key={card.id}
            card={card}
            isSelected={true}
            onClick={() => onCardSelect(card)}
          />
        ))}
        {Array.from({ length: maxCards - selectedCards.length }).map((_, index) => (
          <Card
            key={`empty-${index}`}
            showBack={true}
            onClick={() => setShowPicker(true)}
            className="opacity-50"
          />
        ))}
      </div>

      {/* Пикер карт */}
      {showPicker && (
        <div className="bg-gray-800 p-4 rounded-lg space-y-3">
          {RANKS.map(rank => (
            <div key={rank} className="flex gap-1 justify-center">
              {SUITS.map(suit => (
                <Card
                  key={`${rank}${suit}`}
                  card={{ rank, suit, id: createCardId(rank, suit) }}
                  isSelected={isCardSelected(rank, suit)}
                  onClick={() => handleCardClick(rank, suit)}
                  className={`
                    w-12 h-16 text-xs
                    ${isCardUsed(rank, suit) ? 'opacity-25 cursor-not-allowed' : 'hover:scale-105'}
                  `}
                />
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};