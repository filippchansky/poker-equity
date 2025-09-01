
// =========================
// Основная функция

import { Card, EquityResult, HandType, Rank, Suit } from "../types/poker";

// =========================
const SIMULATIONS = 10000;

export const calculateEquity = (
  pocket: Card[],
  board: Card[],
  potSize: number,
  betToCall: number
): EquityResult => {
  if (pocket.length !== 2) {
    return {
      equity: 0,
      potOdds: 0,
      recommendation: 'FOLD',
      outs: 0,
      handStrength: 'Invalid Hand',
      explanation: 'Выберите 2 карты для вашей руки',
    };
  }

  const allCards = [...pocket, ...board];
  const currentHand = evaluateHand(allCards);
  const equity = calculateHandEquity(pocket, board);
  const potOdds = calculatePotOdds(potSize, betToCall);
  const outs = calculateOuts(pocket, board);

  const recommendation = equity > potOdds ? 'CALL' : 'FOLD';
  const explanation = generateExplanation(equity, potOdds, outs, currentHand.type, recommendation);

  return {
    equity,
    potOdds,
    recommendation,
    outs,
    handStrength: currentHand.type,
    explanation,
  };
};

// =========================
// Equity через Монте-Карло
// =========================
const calculateHandEquity = (pocket: Card[], board: Card[]): number => {
  return monteCarloEquity(pocket, board, SIMULATIONS);
};

const monteCarloEquity = (pocket: Card[], board: Card[], simulations: number): number => {
  const deck = generateDeck().filter(
    (card) => !pocket.some((p) => p.id === card.id) && !board.some((b) => b.id === card.id)
  );

  let wins = 0;
  let ties = 0;

  for (let i = 0; i < simulations; i++) {
    const tempDeck = [...deck];

    const oppHand = drawRandomCards(tempDeck, 2);
    const missingBoard = drawRandomCards(tempDeck, 5 - board.length);
    const finalBoard = [...board, ...missingBoard];

    const heroHand = evaluateHand([...pocket, ...finalBoard]);
    const oppFinalHand = evaluateHand([...oppHand, ...finalBoard]);

    const result = compareHands(heroHand, oppFinalHand);
    if (result > 0) wins++;
    else if (result === 0) ties++;
  }
  console.log(wins, ties)
  return (wins + ties * 0.5) / simulations * 100;
};

// =========================
// Вспомогательные функции для колоды
// =========================
const generateDeck = (): Card[] => {
  const suits: Suit[] = ['hearts', 'diamonds', 'clubs', 'spades'];
  const ranks: Rank[] = ['2', '3', '4', '5', '6', '7', '8', '9', 'T', 'J', 'Q', 'K', 'A'];

  return ranks.flatMap((rank) =>
    suits.map((suit) => ({
      rank,
      suit,
      id: `${rank}${suit}`,
    }))
  );
};

const drawRandomCards = (deck: Card[], count: number): Card[] => {
  const result: Card[] = [];
  for (let i = 0; i < count; i++) {
    const idx = Math.floor(Math.random() * deck.length);
    result.push(deck[idx]);
    deck.splice(idx, 1);
  }
  return result;
};

// =========================
// Оценка руки
// =========================
const rankOrder: Rank[] = ['2', '3', '4', '5', '6', '7', '8', '9', 'T', 'J', 'Q', 'K', 'A'];
const rankToValue = (rank: Rank): number => rankOrder.indexOf(rank);

const handStrengthMap: Record<HandType, number> = {
  'High Card': 1,
  Pair: 2,
  'Two Pair': 3,
  'Three of a Kind': 4,
  Straight: 5,
  Flush: 6,
  'Full House': 7,
  'Four of a Kind': 8,
  'Straight Flush': 9,
  'Royal Flush': 10,
};

interface EvaluatedHand {
  type: HandType;
  rankValue: number;
  kickers: number[];
}

export const evaluateHand = (cards: Card[]): EvaluatedHand => {
  const values = cards.map((c) => rankToValue(c.rank)).sort((a, b) => b - a);
  const suits = cards.map((c) => c.suit);

  const suitCount: Record<Suit, number> = { hearts: 0, diamonds: 0, clubs: 0, spades: 0 };
  suits.forEach((s) => suitCount[s]++);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const flushSuit = (Object.entries(suitCount).find(([_, c]) => c >= 5)?.[0] as Suit) || null;
  let flushValues: number[] = [];
  if (flushSuit) {
    flushValues = cards
      .filter((c) => c.suit === flushSuit)
      .map((c) => rankToValue(c.rank))
      .sort((a, b) => b - a);
  }

  const uniqValues = [...new Set(values)].sort((a, b) => b - a);
  if (uniqValues[0] === 12) uniqValues.push(-1); // A как 1
  let straightHigh = -1;
  for (let i = 0; i <= uniqValues.length - 5; i++) {
    if (uniqValues[i] - uniqValues[i + 4] === 4) {
      straightHigh = uniqValues[i];
      break;
    }
  }

  let straightFlushHigh = -1;
  if (flushSuit) {
    const flushSet = [...new Set(flushValues)].sort((a, b) => b - a);
    if (flushSet[0] === 12) flushSet.push(-1);
    for (let i = 0; i <= flushSet.length - 5; i++) {
      if (flushSet[i] - flushSet[i + 4] === 4) {
        straightFlushHigh = flushSet[i];
        break;
      }
    }
  }

  if (straightFlushHigh === 12) {
    return { type: 'Royal Flush', rankValue: handStrengthMap['Royal Flush'], kickers: [] };
  }
  if (straightFlushHigh >= 0) {
    return {
      type: 'Straight Flush',
      rankValue: handStrengthMap['Straight Flush'],
      kickers: [straightFlushHigh],
    };
  }

  const counts: Record<number, number> = {};
  values.forEach((v) => (counts[v] = (counts[v] || 0) + 1));
  const sortedByCount = Object.entries(counts)
    .map(([v, c]) => ({ v: parseInt(v), c }))
    .sort((a, b) => (b.c === a.c ? b.v - a.v : b.c - a.c));

  if (sortedByCount[0].c === 4) {
    const quad = sortedByCount[0].v;
    const kicker = values.find((v) => v !== quad)!;
    return {
      type: 'Four of a Kind',
      rankValue: handStrengthMap['Four of a Kind'],
      kickers: [quad, kicker],
    };
  }

  if (sortedByCount[0].c === 3 && sortedByCount[1]?.c >= 2) {
    return {
      type: 'Full House',
      rankValue: handStrengthMap['Full House'],
      kickers: [sortedByCount[0].v, sortedByCount[1].v],
    };
  }

  if (flushSuit) {
    return { type: 'Flush', rankValue: handStrengthMap['Flush'], kickers: flushValues.slice(0, 5) };
  }

  if (straightHigh >= 0) {
    return { type: 'Straight', rankValue: handStrengthMap['Straight'], kickers: [straightHigh] };
  }

  if (sortedByCount[0].c === 3) {
    const triple = sortedByCount[0].v;
    const kickers = values.filter((v) => v !== triple).slice(0, 2);
    return {
      type: 'Three of a Kind',
      rankValue: handStrengthMap['Three of a Kind'],
      kickers: [triple, ...kickers],
    };
  }

  if (sortedByCount[0].c === 2 && sortedByCount[1]?.c === 2) {
    const highPair = sortedByCount[0].v;
    const lowPair = sortedByCount[1].v;
    const kicker = values.find((v) => v !== highPair && v !== lowPair)!;
    return {
      type: 'Two Pair',
      rankValue: handStrengthMap['Two Pair'],
      kickers: [highPair, lowPair, kicker],
    };
  }

  if (sortedByCount[0].c === 2) {
    const pair = sortedByCount[0].v;
    const kickers = values.filter((v) => v !== pair).slice(0, 3);
    return { type: 'Pair', rankValue: handStrengthMap['Pair'], kickers: [pair, ...kickers] };
  }

  return {
    type: 'High Card',
    rankValue: handStrengthMap['High Card'],
    kickers: values.slice(0, 5),
  };
};

// =========================
// Сравнение рук
// =========================
export const compareHands = (a: EvaluatedHand, b: EvaluatedHand): number => {
  if (a.rankValue > b.rankValue) return 1;
  if (a.rankValue < b.rankValue) return -1;

  for (let i = 0; i < Math.max(a.kickers.length, b.kickers.length); i++) {
    const av = a.kickers[i] ?? -1;
    const bv = b.kickers[i] ?? -1;
    if (av > bv) return 1;
    if (av < bv) return -1;
  }
  return 0;
};

// =========================
// Пот-оддсы, ауты и объяснение
// (пока stub — можно доработать)
// =========================
const calculatePotOdds = (potSize: number, betToCall: number): number => {
  return betToCall / (potSize + betToCall) * 100;
};

const calculateOuts = (_pocket: Card[], _board: Card[]): number => {
  return 0; // можно реализовать позже
};

const generateExplanation = (
  equity: number,
  potOdds: number,
  outs: number,
  handStrength: string,
  recommendation: 'CALL' | 'FOLD'
): string => {
  return `У вас ${handStrength}. Equity: ${(equity * 100).toFixed(1)}%, Pot Odds: ${(
    potOdds * 100
  ).toFixed(1)}%. Рекомендация: ${recommendation}.`;
};
