export const CARD_VALUES: Record<string, number> = {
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

export const SUITS = ["♠", "♥", "♦", "♣"] as const;

export const SUIT_COLORS: Record<string, string> = {
  "♠": "text-gray-900",
  "♥": "text-red-600",
  "♦": "text-red-600",
  "♣": "text-gray-900",
};

export const INITIAL_BALANCE = 1000;
export const TRAINING_BALANCE = 999999;
export const MAX_BONUS_BET = 20;
export const WINNING_MULTIPLIER = 1.5;
export const BONUS_MULTIPLIER = 5;
export const TARGET_WINS = 5;
