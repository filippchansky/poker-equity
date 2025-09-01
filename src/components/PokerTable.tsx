import React from 'react';
import { Card as CardType } from '../types/poker';
import { Card } from './Card';

interface PokerTableProps {
  pocket: CardType[];
  board: CardType[];
  onPocketCardRemove: (card: CardType) => void;
  onBoardCardRemove: (card: CardType) => void;
}

export const PokerTable: React.FC<PokerTableProps> = ({
  pocket,
  board,
  onPocketCardRemove,
  onBoardCardRemove
}) => {
  return (
    <div className="bg-gradient-to-br from-green-800 to-green-900 p-8 rounded-2xl border-4 border-yellow-600 shadow-2xl">
      <div className="space-y-8">
        {/* Борд */}
        <div className="text-center space-y-4">
          <h3 className="text-lg font-semibold text-white">Борд</h3>
          <div className="flex justify-center gap-2">
            {/* Флоп */}
            <div className="flex gap-1">
              {Array.from({ length: 3 }).map((_, index) => (
                <Card
                  key={`flop-${index}`}
                  card={board[index]}
                  onClick={board[index] ? () => onBoardCardRemove(board[index]) : undefined}
                  showBack={!board[index]}
                  className="hover:scale-105"
                />
              ))}
            </div>
            
            {/* Тёрн */}
            <div className="ml-2">
              <Card
                card={board[3]}
                onClick={board[3] ? () => onBoardCardRemove(board[3]) : undefined}
                showBack={!board[3]}
                className="hover:scale-105"
              />
            </div>
            
            {/* Ривер */}
            <div className="ml-2">
              <Card
                card={board[4]}
                onClick={board[4] ? () => onBoardCardRemove(board[4]) : undefined}
                showBack={!board[4]}
                className="hover:scale-105"
              />
            </div>
          </div>
          <div className="text-xs text-gray-300">
            Флоп • Тёрн • Ривер
          </div>
        </div>

        {/* Карманные карты */}
        <div className="text-center space-y-4">
          <h3 className="text-lg font-semibold text-white">Ваши карты</h3>
          <div className="flex justify-center gap-2">
            {Array.from({ length: 2 }).map((_, index) => (
              <Card
                key={`pocket-${index}`}
                card={pocket[index]}
                onClick={pocket[index] ? () => onPocketCardRemove(pocket[index]) : undefined}
                showBack={!pocket[index]}
                className="hover:scale-105"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};