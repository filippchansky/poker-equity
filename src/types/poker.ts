export type Suit = 'hearts' | 'diamonds' | 'clubs' | 'spades';
export type Rank = '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'T' | 'J' | 'Q' | 'K' | 'A';

export interface Card {
  rank: Rank;
  suit: Suit;
  id: string;
}

export type Position = 
  | 'UTG' | 'UTG+1' | 'MP' | 'MP+1' | 'CO' | 'BTN' | 'SB' | 'BB';

export interface HandRange {
  pocket: Card[];
  board: Card[];
  position: Position;
  potSize: number;
  betToCall: number;
}

export interface EquityResult {
  equity: number;
  potOdds: number;
  recommendation: 'CALL' | 'FOLD';
  outs: number;
  handStrength: string;
  explanation: string;
}

export type HandType = 
  | 'High Card'
  | 'Pair' 
  | 'Two Pair'
  | 'Three of a Kind'
  | 'Straight'
  | 'Flush'
  | 'Full House'
  | 'Four of a Kind'
  | 'Straight Flush'
  | 'Royal Flush';