import React, { useState, useEffect } from 'react';
import { Card as CardType, Position, EquityResult } from './types/poker';
import { CardPicker } from './components/CardPicker';
import { PokerTable } from './components/PokerTable';
import { PotCalculator } from './components/PotCalculator';
import { EquityDisplay } from './components/EquityDisplay';
import { ActionHistory } from './components/ActionHistory';
import { calculateEquity } from './utils/equityCalculator';
import { Spade as Spades, Calculator, BookOpen } from 'lucide-react';
import Providers from './Providers/Providers';

interface HistoryEntry {
  id: string;
  timestamp: Date;
  result: EquityResult;
  potSize: number;
  betToCall: number;
}

function App() {
  const [pocket, setPocket] = useState<CardType[]>([]);
  const [board, setBoard] = useState<CardType[]>([]);
  const [position, setPosition] = useState<Position>('BTN');
  const [potSize, setPotSize] = useState<number>(100);
  const [betToCall, setBetToCall] = useState<number>(20);
  const [result, setResult] = useState<EquityResult | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [activeTab, setActiveTab] = useState<'pocket' | 'board'>('pocket');

  console.log(pocket)
  console.log(board)

  const allUsedCards = [...pocket, ...board];

  console.log(allUsedCards)

  const handlePocketCardSelect = (card: CardType) => {
    setPocket((prev) => {
      const exists = prev.find((c) => c.id === card.id);
      if (exists) {
        return prev.filter((c) => c.id !== card.id);
      } else {
        return prev.length < 2 ? [...prev, card] : prev;
      }
    });
  };

  const handleBoardCardSelect = (card: CardType) => {
    setBoard((prev) => {
      const exists = prev.find((c) => c.id === card.id);
      if (exists) {
        return prev.filter((c) => c.id !== card.id);
      } else {
        return prev.length < 5 ? [...prev, card] : prev;
      }
    });
  };

  const handlePocketCardRemove = (card: CardType) => {
    setPocket((prev) => prev.filter((c) => c.id !== card.id));
  };

  const handleBoardCardRemove = (card: CardType) => {
    setBoard((prev) => prev.filter((c) => c.id !== card.id));
  };

  const saveToHistory = (result: EquityResult) => {
    const entry: HistoryEntry = {
      id: Date.now().toString(),
      timestamp: new Date(),
      result,
      potSize,
      betToCall,
    };
    setHistory((prev) => [entry, ...prev.slice(0, 9)]); // Храним последние 10 записей
  };

  // Автоматический расчет при изменении параметров
  useEffect(() => {
    if (pocket.length === 2 && potSize > 0 && betToCall > 0) {
      const newResult = calculateEquity(pocket, board, potSize, betToCall);
      setResult(newResult);

      // Сохраняем в историю только если это новый расчет
      if (
        !result ||
        result.equity !== newResult.equity ||
        result.recommendation !== newResult.recommendation
      ) {
        saveToHistory(newResult);
      }
    } else {
      setResult(null);
    }
  }, [pocket, board, potSize, betToCall]);

  return (
    <Providers>
      <div className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'>
        {/* Header */}
        <header className='bg-gray-800 border-b border-gray-700 p-4'>
          <div className='max-w-7xl mx-auto flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <Spades className='w-8 h-8 text-yellow-500' />
              <h1 className='text-2xl font-bold text-white'>Poker Equity Calculator</h1>
            </div>
            <div className='flex items-center gap-2 text-gray-400'>
              <BookOpen className='w-5 h-5' />
              <span className='text-sm'>Texas Hold'em Trainer</span>
            </div>
          </div>
        </header>

        <div className='max-w-7xl mx-auto p-4 space-y-6'>
          {/* Покерный стол */}
          <PokerTable
            pocket={pocket}
            board={board}
            onPocketCardRemove={handlePocketCardRemove}
            onBoardCardRemove={handleBoardCardRemove}
          />

          <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
            {/* Левая колонка - выбор карт */}
            <div className='space-y-4'>
              {/* Табы для переключения между картами */}
              <div className='flex bg-gray-800 rounded-lg p-1'>
                <button
                  onClick={() => setActiveTab('pocket')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    activeTab === 'pocket'
                      ? 'bg-yellow-600 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Ваши карты ({pocket.length}/2)
                </button>
                <button
                  onClick={() => setActiveTab('board')}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    activeTab === 'board'
                      ? 'bg-yellow-600 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Борд ({board.length}/5)
                </button>
              </div>

              {activeTab === 'pocket' && (
                <CardPicker
                  selectedCards={pocket}
                  onCardSelect={handlePocketCardSelect}
                  maxCards={2}
                  title='Карманные карты'
                  usedCards={allUsedCards}
                />
              )}

              {activeTab === 'board' && (
                <CardPicker
                  selectedCards={board}
                  onCardSelect={handleBoardCardSelect}
                  maxCards={5}
                  title='Общие карты (борд)'
                  usedCards={allUsedCards}
                />
              )}
            </div>

            {/* Средняя колонка - параметры */}
            <div>
              <PotCalculator
                potSize={potSize}
                betToCall={betToCall}
                position={position}
                onPotSizeChange={setPotSize}
                onBetToCallChange={setBetToCall}
                onPositionChange={setPosition}
              />
            </div>

            {/* Правая колонка - результаты */}
            <div>
              {result ? (
                <EquityDisplay result={result} />
              ) : (
                <div className='bg-gray-800 p-6 rounded-lg text-center'>
                  <Calculator className='w-12 h-12 text-gray-500 mx-auto mb-4' />
                  <div className='text-gray-400'>
                    Выберите карманные карты и укажите параметры для расчета
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* История решений */}
          <ActionHistory history={history} onClearHistory={() => setHistory([])} />

          {/* Подсказки для новичков */}
          <div className='bg-gray-800 p-6 rounded-lg border border-gray-700'>
            <h3 className='text-lg font-semibold text-white mb-4'>Подсказки</h3>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300'>
              <div>
                <strong className='text-yellow-400'>Equity:</strong> Вероятность выигрыша вашей руки
                против случайных рук противников
              </div>
              <div>
                <strong className='text-blue-400'>Pot Odds:</strong> Процент банка, который вам
                нужно заплатить за колл
              </div>
              <div>
                <strong className='text-green-400'>Ауты:</strong> Количество карт, которые могут
                улучшить вашу руку
              </div>
              <div>
                <strong className='text-purple-400'>Позиция:</strong> Ваше место за столом влияет на
                диапазон рук для игры
              </div>
            </div>
          </div>
        </div>
      </div>
    </Providers>
  );
}

export default App;
