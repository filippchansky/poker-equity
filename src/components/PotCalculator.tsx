import React from 'react';
import { Position } from '../types/poker';
import { TextField } from '@mui/material';

interface PotCalculatorProps {
  potSize: number;
  betToCall: number;
  position: Position;
  onPotSizeChange: (value: number) => void;
  onBetToCallChange: (value: number) => void;
  onPositionChange: (position: Position) => void;
}

const POSITIONS: Position[] = ['UTG', 'UTG+1', 'MP', 'MP+1', 'CO', 'BTN', 'SB', 'BB'];

const POSITION_DESCRIPTIONS = {
  UTG: 'Under the Gun - ранняя позиция',
  'UTG+1': 'UTG+1 - ранняя позиция',
  MP: 'Middle Position - средняя позиция',
  'MP+1': 'MP+1 - средняя позиция',
  CO: 'Cut Off - поздняя позиция',
  BTN: 'Button - лучшая позиция',
  SB: 'Small Blind - невыгодная позиция',
  BB: 'Big Blind - обязательная ставка',
};

export const PotCalculator: React.FC<PotCalculatorProps> = ({
  potSize,
  betToCall,
  position,
  onPotSizeChange,
  onBetToCallChange,
  onPositionChange,
}) => {
  const potOdds = betToCall > 0 ? (betToCall / (potSize + betToCall)) * 100 : 0;

  return (
    <div className='bg-gray-800 p-6 rounded-lg space-y-4'>
      <h3 className='text-xl font-semibold text-white mb-4'>Параметры игры</h3>

      {/* Позиция */}
      <div className='space-y-2'>
        <label className='block text-sm font-medium text-gray-300'>Позиция за столом</label>
        <select
          value={position}
          onChange={(e) => onPositionChange(e.target.value as Position)}
          className='w-full p-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500'
        >
          {POSITIONS.map((pos) => (
            <option key={pos} value={pos}>
              {pos} - {POSITION_DESCRIPTIONS[pos]}
            </option>
          ))}
        </select>
      </div>

      {/* Размер банка */}
      <div className='space-y-2'>
        <div className='relative'>
          <TextField
            label='Размер банка'
            className='w-full'
            value={potSize}
            onChange={(e) => onPotSizeChange(Number(e.target.value))}
          />
        </div>
      </div>

      {/* Ставка для колла */}
      <div className='space-y-2'>
        <div className='relative'>
          <TextField
            label='Ставка для колла'
            className='w-full'
            value={betToCall}
            onChange={(e) => onBetToCallChange(Number(e.target.value))}
          />
        </div>
      </div>

      {/* Pot Odds */}
      {betToCall > 0 && (
        <div className='p-3 bg-gray-700 rounded-lg border border-gray-600'>
          <div className='text-sm text-gray-400'>Pot Odds</div>
          <div className='text-lg font-bold text-yellow-400'>{potOdds.toFixed(1)}%</div>
          <div className='text-xs text-gray-400'>
            {betToCall}₽ для выигрыша {potSize + betToCall}₽
          </div>
        </div>
      )}
    </div>
  );
};
