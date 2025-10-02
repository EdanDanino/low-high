import { Card } from "../types/GameTypes";

const CARD_VALUES: Record<string, number> = {
  A: 14,
  K: 13,
  Q: 12,
  J: 11,
  "10": 10,
  "9": 9,
  "8": 8,
  "7": 7,
  "6": 6,
  "5": 5,
  "4": 4,
  "3": 3,
  "2": 2,
};

const SUITS = ["♠", "♥", "♦", "♣"] as const;

export function createDeck(): Card[] {
  const deck: Card[] = [];

  Object.entries(CARD_VALUES).forEach(([value, numValue]) => {
    SUITS.forEach((suit) => {
      deck.push({ value, suit, numValue });
    });
  });

  return deck;
}

export function shuffleDeck(deck: Card[]): Card[] {
  const newDeck = [...deck];

  for (let i = newDeck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newDeck[i], newDeck[j]] = [newDeck[j], newDeck[i]];
  }

  return newDeck;
}

export function getNextCard(deck: Card[], index: number): Card | null {
  return deck[index] || null;
}
