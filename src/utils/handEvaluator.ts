import { Card, HandType, Rank } from '../types/poker';
import { RANK_VALUES } from './cardUtils';

export const evaluateHand = (cards: Card[]): { type: HandType; value: number } => {
  if (cards.length < 5) {
    return { type: 'High Card', value: 0 };
  }

  const sortedCards = [...cards].sort((a, b) => RANK_VALUES[b.rank] - RANK_VALUES[a.rank]);
  
  const ranks = sortedCards.map(card => card.rank);
  const suits = sortedCards.map(card => card.suit);
  
  const rankCounts = ranks.reduce((acc, rank) => {
    acc[rank] = (acc[rank] || 0) + 1;
    return acc;
  }, {} as Record<Rank, number>);
  
  const counts = Object.values(rankCounts).sort((a, b) => b - a);
  const isFlush = suits.every(suit => suit === suits[0]);
  const isStraight = checkStraight(ranks);
  
  if (isFlush && isStraight) {
    const highCard = RANK_VALUES[sortedCards[0].rank];
    if (highCard === 14 && RANK_VALUES[sortedCards[1].rank] === 13) {
      return { type: 'Royal Flush', value: 10000 };
    }
    return { type: 'Straight Flush', value: 9000 + highCard };
  }
  
  if (counts[0] === 4) {
    return { type: 'Four of a Kind', value: 8000 + getQuadValue(rankCounts) };
  }
  
  if (counts[0] === 3 && counts[1] === 2) {
    return { type: 'Full House', value: 7000 + getFullHouseValue(rankCounts) };
  }
  
  if (isFlush) {
    return { type: 'Flush', value: 6000 + getHighCardValue(sortedCards) };
  }
  
  if (isStraight) {
    return { type: 'Straight', value: 5000 + RANK_VALUES[sortedCards[0].rank] };
  }
  
  if (counts[0] === 3) {
    return { type: 'Three of a Kind', value: 4000 + getTripsValue(rankCounts) };
  }
  
  if (counts[0] === 2 && counts[1] === 2) {
    return { type: 'Two Pair', value: 3000 + getTwoPairValue(rankCounts) };
  }
  
  if (counts[0] === 2) {
    return { type: 'Pair', value: 2000 + getPairValue(rankCounts) };
  }
  
  return { type: 'High Card', value: 1000 + getHighCardValue(sortedCards) };
};

const checkStraight = (ranks: Rank[]): boolean => {
  const values = ranks.map(rank => RANK_VALUES[rank]).sort((a, b) => b - a);
  const uniqueValues = [...new Set(values)];
  
  if (uniqueValues.length < 5) return false;
  
  // Check for A-2-3-4-5 straight (wheel)
  if (uniqueValues.includes(14) && uniqueValues.includes(2) && 
      uniqueValues.includes(3) && uniqueValues.includes(4) && uniqueValues.includes(5)) {
    return true;
  }
  
  // Check for regular straight
  for (let i = 0; i <= uniqueValues.length - 5; i++) {
    let consecutive = true;
    for (let j = 1; j < 5; j++) {
      if (uniqueValues[i] - uniqueValues[i + j] !== j) {
        consecutive = false;
        break;
      }
    }
    if (consecutive) return true;
  }
  
  return false;
};

const getQuadValue = (rankCounts: Record<Rank, number>): number => {
  const quadRank = Object.keys(rankCounts).find(rank => rankCounts[rank as Rank] === 4) as Rank;
  return RANK_VALUES[quadRank];
};

const getFullHouseValue = (rankCounts: Record<Rank, number>): number => {
  const tripsRank = Object.keys(rankCounts).find(rank => rankCounts[rank as Rank] === 3) as Rank;
  const pairRank = Object.keys(rankCounts).find(rank => rankCounts[rank as Rank] === 2) as Rank;
  return RANK_VALUES[tripsRank] * 15 + RANK_VALUES[pairRank];
};

const getTripsValue = (rankCounts: Record<Rank, number>): number => {
  const tripsRank = Object.keys(rankCounts).find(rank => rankCounts[rank as Rank] === 3) as Rank;
  return RANK_VALUES[tripsRank];
};

const getTwoPairValue = (rankCounts: Record<Rank, number>): number => {
  const pairRanks = Object.keys(rankCounts)
    .filter(rank => rankCounts[rank as Rank] === 2)
    .map(rank => rank as Rank)
    .sort((a, b) => RANK_VALUES[b] - RANK_VALUES[a]);
  
  return RANK_VALUES[pairRanks[0]] * 15 + RANK_VALUES[pairRanks[1]];
};

const getPairValue = (rankCounts: Record<Rank, number>): number => {
  const pairRank = Object.keys(rankCounts).find(rank => rankCounts[rank as Rank] === 2) as Rank;
  return RANK_VALUES[pairRank];
};

const getHighCardValue = (sortedCards: Card[]): number => {
  return sortedCards.slice(0, 5).reduce((acc, card, index) => {
    return acc + RANK_VALUES[card.rank] * Math.pow(15, 4 - index);
  }, 0);
};