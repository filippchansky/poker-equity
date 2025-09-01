import { Card, Rank, Suit } from '../types/poker';

export const SUITS: Suit[] = ['hearts', 'diamonds', 'clubs', 'spades'];
export const RANKS: Rank[] = ['2', '3', '4', '5', '6', '7', '8', '9', 'T', 'J', 'Q', 'K', 'A'];

export const SUIT_SYMBOLS = {
  hearts: '♥',
  diamonds: '♦',
  clubs: '♣',
  spades: '♠',
};

export const SUIT_COLORS = {
  hearts: 'text-red-500',
  diamonds: 'text-red-500',
  clubs: 'text-gray-800',
  spades: 'text-gray-800',
};

export const RANK_VALUES = {
  '2': 2,
  '3': 3,
  '4': 4,
  '5': 5,
  '6': 6,
  '7': 7,
  '8': 8,
  '9': 9,
  T: 10,
  J: 11,
  Q: 12,
  K: 13,
  A: 14,
};

export const createDeck = (): Card[] => {
  const deck: Card[] = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({
        rank,
        suit,
        id: `${rank}${suit}`,
      });
    }
  }
  return deck;
};

export const createCardId = (rank: Rank, suit: Suit): string => `${rank}${suit}`;

export const parseCardId = (id: string): { rank: Rank; suit: Suit } => {
  return {
    rank: id[0] as Rank,
    suit: id.slice(1) as Suit,
  };
};

export const formatCard = (card: Card): string => {
  return `${card.rank}${SUIT_SYMBOLS[card.suit]}`;
};

export const isCardSelected = (card: Card, selectedCards: Card[]): boolean => {
  return selectedCards.some((selected) => selected.id === card.id);
};
