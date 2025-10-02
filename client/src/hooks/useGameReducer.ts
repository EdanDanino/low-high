import { GameAction, GameState } from "@/types/gameType";
import { INITIAL_BALANCE, TRAINING_BALANCE } from "../constants";
import { useReducer } from "react";

const initialState: GameState = {
  gameMode: null,
  showModeSelector: true,
  players: [],
  currentPlayerIndex: 0,
  showPlayerSetup: false,
  deck: [],
  currentCard: null,
  nextCard: null,
  showNextCard: false,
  consecutiveWins: 0,
  balance: INITIAL_BALANCE,
  currentBet: 100,
  bonusBet: 0,
  gameActive: false,
  message: "",
  messageType: "info",
  showRules: false,
  isAnimating: false,
  celebrate: false,
  shake: false,
  totalGamesPlayed: 0,
  totalWins: 0,
  cardHistory: [],
  showVictorySummary: false,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "SELECT_MODE":
      return {
        ...state,
        gameMode: action.payload,
        showModeSelector: false,
        balance:
          action.payload === "training" ? TRAINING_BALANCE : INITIAL_BALANCE,
        showPlayerSetup: action.payload === "multiplayer",
        message:
          action.payload === "training" ? "🎓 מצב אימון - כסף בלתי מוגבל!" : "",
        messageType: "info",
      };

    case "SHOW_MODE_SELECTOR":
      return {
        ...initialState,
        showModeSelector: true,
      };

    case "SHOW_PLAYER_SETUP":
      return { ...state, showPlayerSetup: true };

    case "HIDE_PLAYER_SETUP":
      return { ...state, showPlayerSetup: false };

    case "ADD_PLAYER":
      return {
        ...state,
        players: [...state.players, action.payload],
      };

    case "REMOVE_PLAYER":
      return {
        ...state,
        players: state.players.filter((_, i) => i !== action.payload),
      };

    case "START_MULTIPLAYER":
      return {
        ...state,
        players: action.payload,
        showPlayerSetup: false,
        currentPlayerIndex: 0,
        balance: action.payload[0].balance,
      };

    case "NEXT_PLAYER":
      if (state.gameMode !== "multiplayer") return state;
      const nextIndex = (state.currentPlayerIndex + 1) % state.players.length;
      return {
        ...state,
        currentPlayerIndex: nextIndex,
        balance: state.players[nextIndex].balance,
        consecutiveWins: state.players[nextIndex].consecutiveWins,
      };

    case "START_GAME":
      const newBalance =
        state.gameMode === "training"
          ? state.balance
          : state.balance - state.currentBet - state.bonusBet;

      return {
        ...state,
        deck: action.payload.deck,
        currentCard: action.payload.firstCard,
        nextCard: null,
        showNextCard: false,
        consecutiveWins: 0,
        gameActive: true,
        balance: newBalance,
        message: "🎯 בחר גבוה או נמוך!",
        messageType: "info",
        cardHistory: [
          {
            card: action.payload.firstCard,
            guess: null,
            result: null,
            position: 0,
          },
        ],
        totalGamesPlayed: state.totalGamesPlayed + 1,
      };

    case "SET_CURRENT_BET":
      return { ...state, currentBet: action.payload };

    case "SET_BONUS_BET":
      return { ...state, bonusBet: action.payload };

    case "SHOW_NEXT_CARD":
      return { ...state, nextCard: action.payload, showNextCard: true };

    case "HIDE_NEXT_CARD":
      return { ...state, showNextCard: false };

    case "CORRECT_GUESS":
      const newWins = state.consecutiveWins + 1;
      return {
        ...state,
        consecutiveWins: newWins,
        currentCard: action.payload.card,
        cardHistory: [
          ...state.cardHistory,
          {
            card: action.payload.card,
            guess: action.payload.guess,
            result: "correct",
            position: newWins,
            bonus: action.payload.bonus,
          },
        ],
        message: `✅ נכון! ${newWins}/5 ניחושים נכונים`,
        messageType: "success",
      };

    case "WRONG_GUESS":
      return {
        ...state,
        gameActive: false,
        cardHistory: [
          ...state.cardHistory,
          {
            card: action.payload.card,
            guess: action.payload.guess,
            result: "wrong",
            position: state.consecutiveWins + 1,
          },
        ],
        message: `❌ טעות! ${
          state.gameMode === "training"
            ? "נסה שוב"
            : `הפסדת ${state.currentBet + state.bonusBet}₪`
        }`,
        messageType: "error",
      };

    case "GAME_WON":
      return {
        ...state,
        gameActive: false,
        totalWins: state.totalWins + 1,
        message: `🏆 ניצחון מושלם! זכית ${action.payload}₪!`,
        messageType: "success",
      };

    case "SET_MESSAGE":
      return {
        ...state,
        message: action.payload.message,
        messageType: action.payload.type,
      };

    case "SET_ANIMATING":
      return { ...state, isAnimating: action.payload };

    case "SET_CELEBRATE":
      return { ...state, celebrate: action.payload };

    case "SET_SHAKE":
      return { ...state, shake: action.payload };

    case "TOGGLE_RULES":
      return { ...state, showRules: !state.showRules };

    case "SHOW_VICTORY_SUMMARY":
      return { ...state, showVictorySummary: true };

    case "HIDE_VICTORY_SUMMARY":
      return { ...state, showVictorySummary: false };

    case "UPDATE_BALANCE":
      return { ...state, balance: state.balance + action.payload };

    case "RESET_GAME":
      return { ...initialState };

    default:
      return state;
  }
}

export function useGameReducer() {
  return useReducer(gameReducer, initialState);
}
