import React from "react";
import { DollarSign, Award, Info } from "lucide-react";
import { GameMode } from "../types/game.types";

interface GameStatsProps {
  balance: number;
  gameMode: GameMode;
  currentBet: number;
  bonusBet: number;
  consecutiveWins: number;
  totalGamesPlayed: number;
  totalWins: number;
  gameActive: boolean;
  onBetChange: (bet: number) => void;
  onBonusBetChange: (bet: number) => void;
}

const GameStats: React.FC<GameStatsProps> = ({
  balance,
  gameMode,
  currentBet,
  bonusBet,
  consecutiveWins,
  totalGamesPlayed,
  totalWins,
  gameActive,
  onBetChange,
  onBonusBetChange,
}) => {
  return (
    <div className="space-y-4">
      {/* Balance Card */}
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <div className="text-center mb-4">
          <DollarSign className="w-8 h-8 mx-auto text-green-600 mb-2" />
          <p className="text-sm text-gray-600">יתרה</p>
          <p
            className={`text-4xl font-bold ${
              gameMode === "training" ? "text-purple-600" : "text-green-600"
            }`}
          >
            {gameMode === "training" ? "∞" : `₪${balance}`}
          </p>
          {gameMode === "training" && (
            <p className="text-xs text-purple-500 mt-1">כסף בלתי מוגבל</p>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              הימור ראשי
            </label>
            <input
              type="number"
              value={currentBet}
              onChange={(e) =>
                onBetChange(Math.max(10, parseInt(e.target.value) || 10))
              }
              disabled={gameActive}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none disabled:bg-gray-100"
              min="10"
              step="10"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              הימור בונוס (מקס 20₪)
            </label>
            <input
              type="number"
              value={bonusBet}
              onChange={(e) =>
                onBonusBetChange(
                  Math.min(20, Math.max(0, parseInt(e.target.value) || 0))
                )
              }
              disabled={gameActive}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none disabled:bg-gray-100"
              min="0"
              max="20"
              step="5"
            />
          </div>
        </div>
      </div>

      {/* Win Progress */}
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-6 h-6 text-yellow-500" />
          <p className="font-semibold text-gray-800">ניחושים נכונים</p>
        </div>
        <div className="flex gap-2 justify-center">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className={`
                w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white
                transition-all duration-500 transform
                ${
                  i <= consecutiveWins
                    ? "bg-green-500 scale-125 shadow-lg"
                    : "bg-gray-300 scale-100"
                }
              `}
            >
              {i}
            </div>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <p className="font-semibold text-gray-800 mb-3">סטטיסטיקות</p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">משחקים:</span>
            <span className="font-bold">{totalGamesPlayed}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">ניצחונות:</span>
            <span className="font-bold text-green-600">{totalWins}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">אחוז זכייה:</span>
            <span className="font-bold text-blue-600">
              {totalGamesPlayed > 0
                ? ((totalWins / totalGamesPlayed) * 100).toFixed(1)
                : 0}
              %
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          /* This will be handled by parent */
        }}
        className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
      >
        <Info className="w-5 h-5" />
        חוקי המשחק
      </button>
    </div>
  );
};

export default GameStats;
