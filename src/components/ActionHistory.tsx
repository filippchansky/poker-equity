import React from 'react';
import { EquityResult } from '../types/poker';
import { Clock, TrendingUp, TrendingDown } from 'lucide-react';

interface HistoryEntry {
  id: string;
  timestamp: Date;
  result: EquityResult;
  potSize: number;
  betToCall: number;
}

interface ActionHistoryProps {
  history: HistoryEntry[];
  onClearHistory: () => void;
}

export const ActionHistory: React.FC<ActionHistoryProps> = ({ history, onClearHistory }) => {
  if (history.length === 0) {
    return (
      <div className="bg-gray-800 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-yellow-500" />
          История решений
        </h3>
        <div className="text-gray-400 text-center py-8">
          История решений пока пуста
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 p-6 rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-yellow-500" />
          История решений
        </h3>
        <button
          onClick={onClearHistory}
          className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
        >
          Очистить
        </button>
      </div>

      <div className="space-y-3 max-h-64 overflow-y-auto">
        {history.map((entry) => (
          <div
            key={entry.id}
            className="bg-gray-700 p-3 rounded-lg border-l-4 border-l-yellow-500"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {entry.result.recommendation === 'CALL' ? (
                  <TrendingUp className="w-4 h-4 text-green-400" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-400" />
                )}
                <span className={`font-semibold ${
                  entry.result.recommendation === 'CALL' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {entry.result.recommendation === 'CALL' ? 'КОЛЛИТЬ' : 'ФОЛДИТЬ'}
                </span>
              </div>
              <div className="text-xs text-gray-400">
                {entry.timestamp.toLocaleTimeString()}
              </div>
            </div>
            
            <div className="text-sm text-gray-300">
              <div>Рука: {entry.result.handStrength}</div>
              <div>
                Equity: {entry.result.equity.toFixed(1)}% | 
                Pot Odds: {entry.result.potOdds.toFixed(1)}% | 
                Ауты: {entry.result.outs}
              </div>
              <div>
                Банк: {entry.potSize}₽ | Колл: {entry.betToCall}₽
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};