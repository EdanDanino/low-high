import { Card } from "../types/game.types";
import { CARD_VALUES, SUITS } from "../constants";

export const createDeck = (): Card[] => {
  const deck: Card[] = [];
  Object.keys(CARD_VALUES).forEach((value) => {
    SUITS.forEach((suit) => {
      deck.push({
        value,
        suit,
        numValue: CARD_VALUES[value],
      });
    });
  });
  return deck;
};

export const shuffleDeck = (deck: Card[]): Card[] => {
  const newDeck = [...deck];
  for (let i = newDeck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newDeck[i], newDeck[j]] = [newDeck[j], newDeck[i]];
  }
  return newDeck;
};

export const canGuessHigh = (card: Card | null): boolean => {
  if (!card) return true;
  return card.value !== "A";
};

export const canGuessLow = (card: Card | null): boolean => {
  if (!card) return true;
  return card.value !== "2";
};

export const getCardHint = (card: Card | null): string => {
  if (!card) return "";

  if (card.value === "A") {
    return "⚠️ אס - ניתן לנחש רק נמוך (מובטח כמעט ~94%)";
  }
  if (card.value === "2") {
    return "⚠️ שתיים - ניתן לנחש רק גבוה (מובטח כמעט ~86%)";
  }
  if (card.value === "K") {
    return "💡 מלך - חופש מלא בבחירה";
  }
  return "💭 בחר את האפשרות עם הסיכויים הטובים יותר";
};
