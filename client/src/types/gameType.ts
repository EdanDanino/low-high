// Game types
export type GameMode = "solo" | "training" | "multiplayer" | null;
export type MessageType = "info" | "success" | "error";

export interface Card {
  value: string;
  suit: string;
  numValue: number;
}

export interface CardHistoryItem {
  card: Card;
  guess: "high" | "low" | null;
  result: "correct" | "wrong" | null;
  position: number;
  bonus?: boolean;
}

export interface Player {
  name: string;
  balance: number;
  gamesPlayed: number;
  wins: number;
  consecutiveWins: number;
}

export interface GameState {
  // Game Mode
  gameMode: GameMode;
  showModeSelector: boolean;

  // Multiplayer
  players: Player[];
  currentPlayerIndex: number;
  showPlayerSetup: boolean;

  // Game State
  deck: Card[];
  currentCard: Card | null;
  nextCard: Card | null;
  showNextCard: boolean;
  consecutiveWins: number;
  balance: number;
  currentBet: number;
  bonusBet: number;
  gameActive: boolean;

  // UI State
  message: string;
  messageType: MessageType;
  showRules: boolean;
  isAnimating: boolean;
  celebrate: boolean;
  shake: boolean;

  // Stats
  totalGamesPlayed: number;
  totalWins: number;

  // History
  cardHistory: CardHistoryItem[];
  showVictorySummary: boolean;
}

export type GameAction =
  | { type: "SELECT_MODE"; payload: GameMode }
  | { type: "SHOW_MODE_SELECTOR" }
  | { type: "SHOW_PLAYER_SETUP" }
  | { type: "HIDE_PLAYER_SETUP" }
  | { type: "ADD_PLAYER"; payload: Player }
  | { type: "REMOVE_PLAYER"; payload: number }
  | { type: "START_MULTIPLAYER"; payload: Player[] }
  | { type: "NEXT_PLAYER" }
  | { type: "START_GAME"; payload: { deck: Card[]; firstCard: Card } }
  | { type: "SET_CURRENT_BET"; payload: number }
  | { type: "SET_BONUS_BET"; payload: number }
  | { type: "SHOW_NEXT_CARD"; payload: Card }
  | { type: "HIDE_NEXT_CARD" }
  | {
      type: "CORRECT_GUESS";
      payload: { card: Card; guess: "high" | "low"; bonus: boolean };
    }
  | { type: "WRONG_GUESS"; payload: { card: Card; guess: "high" | "low" } }
  | { type: "GAME_WON"; payload: number }
  | { type: "SET_MESSAGE"; payload: { message: string; type: MessageType } }
  | { type: "SET_ANIMATING"; payload: boolean }
  | { type: "SET_CELEBRATE"; payload: boolean }
  | { type: "SET_SHAKE"; payload: boolean }
  | { type: "TOGGLE_RULES" }
  | { type: "SHOW_VICTORY_SUMMARY" }
  | { type: "HIDE_VICTORY_SUMMARY" }
  | { type: "UPDATE_BALANCE"; payload: number }
  | { type: "RESET_GAME" };
