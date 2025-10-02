import React from "react";
import { TrendingUp, TrendingDown, RefreshCw } from "lucide-react";
import { Card, GameMode } from "../types/game.types";

interface GameActionsProps {
  gameActive: boolean;
  currentCard: Card | null;
  canGuessHigh: boolean;
  canGuessLow: boolean;
  isAnimating: boolean;
  gameMode: GameMode;
  balance: number;
  currentBet: number;
  onStartGame: () => void;
  onGuess: (guess: "high" | "low") => void;
  hint: string;
}

const GameActions: React.FC<GameActionsProps> = ({
  gameActive,
  currentCard,
  canGuessHigh,
  canGuessLow,
  isAnimating,
  gameMode,
  balance,
  currentBet,
  onStartGame,
  onGuess,
  hint,
}) => {
  return (
    <div className="flex flex-col items-center gap-4">
      {!gameActive ? (
        <button
          onClick={onStartGame}
          disabled={gameMode !== "training" && balance < currentBet}
          className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-12 rounded-2xl shadow-xl transition-all transform hover:scale-105 disabled:scale-100 text-xl flex items-center gap-3"
        >
          <RefreshCw className="w-6 h-6" />
          התחל משחק חדש
        </button>
      ) : (
        <div className="flex gap-6">
          <button
            onClick={() => onGuess("high")}
            disabled={!canGuessHigh || isAnimating}
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-10 rounded-2xl shadow-xl transition-all transform hover:scale-105 disabled:scale-100 text-xl flex items-center gap-3"
          >
            <TrendingUp className="w-6 h-6" />
            גבוה
          </button>
          <button
            onClick={() => onGuess("low")}
            disabled={!canGuessLow || isAnimating}
            className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-10 rounded-2xl shadow-xl transition-all transform hover:scale-105 disabled:scale-100 text-xl flex items-center gap-3"
          >
            <TrendingDown className="w-6 h-6" />
            נמוך
          </button>
        </div>
      )}

      {currentCard && gameActive && hint && (
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4 max-w-md">
          <p className="text-center text-gray-700 font-medium">{hint}</p>
        </div>
      )}
    </div>
  );
};

export default GameActions;
