import React from 'react';
import { EquityResult } from '../types/poker';
import { TrendingUp, TrendingDown, Calculator, Target } from 'lucide-react';

interface EquityDisplayProps {
  result: EquityResult;
}

export const EquityDisplay: React.FC<EquityDisplayProps> = ({ result }) => {
  const { equity, potOdds, recommendation, outs, handStrength, explanation } = result;

  const getRecommendationColor = (rec: 'CALL' | 'FOLD') => {
    return rec === 'CALL' 
      ? 'bg-gradient-to-r from-green-600 to-green-700 border-green-500' 
      : 'bg-gradient-to-r from-red-600 to-red-700 border-red-500';
  };

  const getRecommendationIcon = (rec: 'CALL' | 'FOLD') => {
    return rec === 'CALL' ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />;
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg space-y-6">
      <h3 className="text-xl font-semibold text-white flex items-center gap-2">
        <Calculator className="w-5 h-5 text-yellow-500" />
        Анализ решения
      </h3>

      {/* Основная рекомендация */}
      <div className={`
        p-4 rounded-lg border-2 text-center
        ${getRecommendationColor(recommendation)}
      `}>
        <div className="flex items-center justify-center gap-3 mb-2">
          {getRecommendationIcon(recommendation)}
          <span className="text-2xl font-bold text-white">
            {recommendation === 'CALL' ? 'КОЛЛИТЬ' : 'ФОЛДИТЬ'}
          </span>
        </div>
        <div className="text-sm text-gray-200">
          Математическая рекомендация
        </div>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-700 p-4 rounded-lg text-center">
          <div className="text-sm text-gray-400 mb-1">Equity</div>
          <div className="text-2xl font-bold text-green-400">
            {equity.toFixed(1)}%
          </div>
          <div className="text-xs text-gray-500">
            Шанс на победу
          </div>
        </div>

        <div className="bg-gray-700 p-4 rounded-lg text-center">
          <div className="text-sm text-gray-400 mb-1">Pot Odds</div>
          <div className="text-2xl font-bold text-blue-400">
            {potOdds.toFixed(1)}%
          </div>
          <div className="text-xs text-gray-500">
            Требуемая equity
          </div>
        </div>

        <div className="bg-gray-700 p-4 rounded-lg text-center">
          <div className="text-sm text-gray-400 mb-1 flex items-center justify-center gap-1">
            <Target className="w-4 h-4" />
            Ауты
          </div>
          <div className="text-2xl font-bold text-yellow-400">
            {outs}
          </div>
          <div className="text-xs text-gray-500">
            Улучшающие карты
          </div>
        </div>
      </div>

      {/* Сила руки */}
      <div className="bg-gray-700 p-4 rounded-lg">
        <div className="text-sm text-gray-400 mb-2">Текущая рука</div>
        <div className="text-lg font-semibold text-white">
          {handStrength}
        </div>
      </div>

      {/* Объяснение */}
      <div className="bg-gray-700 p-4 rounded-lg">
        <div className="text-sm text-gray-400 mb-2">Математическое обоснование</div>
        <div className="text-sm text-gray-200 leading-relaxed">
          {explanation}
        </div>
      </div>

      {/* Дополнительная информация */}
      <div className="bg-blue-900 bg-opacity-50 p-4 rounded-lg border border-blue-700">
        <div className="text-sm text-blue-200">
          <strong>Правило принятия решений:</strong><br />
          Если ваша equity больше pot odds - коллите. 
          Если меньше - фолдите. Это обеспечивает долгосрочную прибыльность.
        </div>
      </div>
    </div>
  );
};