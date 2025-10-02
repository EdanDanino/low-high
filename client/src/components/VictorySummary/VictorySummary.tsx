import React from "react";
import { CardHistoryItem } from "../types/game.types";
import { SUIT_COLORS } from "../constants";

interface VictorySummaryProps {
  isOpen: boolean;
  onClose: () => void;
  cardHistory: CardHistoryItem[];
  winAmount: string;
  currentBet: number;
}

const VictorySummary: React.FC<VictorySummaryProps> = ({
  isOpen,
  onClose,
  cardHistory,
  winAmount,
  currentBet,
}) => {
  if (!isOpen) return null;

  const highGuesses = cardHistory.filter((h) => h.guess === "high").length;
  const lowGuesses = cardHistory.filter((h) => h.guess === "low").length;
  const bonuses = cardHistory.filter((h) => h.bonus).length;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl p-8 max-w-3xl w-full shadow-2xl border-4 border-yellow-400 max-h-[90vh] overflow-y-auto">
        <div className="text-center mb-6">
          <div className="text-6xl mb-4 animate-bounce">🏆</div>
          <h2 className="text-4xl font-bold text-yellow-800 mb-2">
            ניצחון מדהים!
          </h2>
          <p className="text-xl text-yellow-700">
            ניחשת 5 קלפים ברציפות בהצלחה!
          </p>
        </div>

        {/* Game Summary Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 text-center shadow-md">
            <div className="text-3xl font-bold text-green-600">
              ₪{winAmount}
            </div>
            <div className="text-sm text-gray-600">זכייה</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-md">
            <div className="text-3xl font-bold text-blue-600">
              {cardHistory.length}
            </div>
            <div className="text-sm text-gray-600">קלפים</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-md">
            <div className="text-3xl font-bold text-purple-600">{bonuses}</div>
            <div className="text-sm text-gray-600">זוגות</div>
          </div>
        </div>

        {/* Complete Card Journey */}
        <div className="bg-white rounded-xl p-6 mb-6 shadow-md">
          <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
            📜 המסע המנצח שלך
          </h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {cardHistory.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center min-w-[90px] relative"
              >
                {/* Card */}
                <div
                  className={`
                  w-16 h-24 rounded-lg shadow-lg flex flex-col items-center justify-center
                  bg-white border-2
                  ${
                    item.result === "correct"
                      ? "border-green-500"
                      : item.result === "wrong"
                      ? "border-red-500"
                      : "border-blue-500"
                  }
                  ${item.bonus ? "ring-2 ring-yellow-400" : ""}
                `}
                >
                  <div
                    className={`text-2xl font-bold ${
                      SUIT_COLORS[item.card.suit]
                    }`}
                  >
                    {item.card.value}
                  </div>
                  <div className={`text-xl ${SUIT_COLORS[item.card.suit]}`}>
                    {item.card.suit}
                  </div>
                </div>

                {/* Info */}
                <div className="mt-1 text-center">
                  {index === 0 ? (
                    <span className="text-xs bg-blue-500 text-white px-2 py-0.5 rounded-full font-bold">
                      START
                    </span>
                  ) : (
                    <div className="flex flex-col gap-0.5">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                          item.result === "correct"
                            ? "bg-green-500 text-white"
                            : "bg-red-500 text-white"
                        }`}
                      >
                        {item.guess === "high" ? "⬆️" : "⬇️"}
                      </span>
                      {item.bonus && (
                        <span className="text-xs bg-yellow-400 text-yellow-900 px-1 py-0.5 rounded font-bold">
                          🎉
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Arrow - RTL FIXED */}
                {index < cardHistory.length - 1 && (
                  <div
                    className="absolute text-lg text-gray-400"
                    style={{ right: "-20px", top: "30px" }}
                  >
                    ←
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Stats */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-md">
          <h3 className="text-lg font-bold text-gray-800 mb-3 text-center">
            סטטיסטיקות מפורטות
          </h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex justify-between p-2 bg-gray-50 rounded">
              <span className="text-gray-600">ניחושים "גבוה":</span>
              <span className="font-bold">{highGuesses}</span>
            </div>
            <div className="flex justify-between p-2 bg-gray-50 rounded">
              <span className="text-gray-600">ניחושים "נמוך":</span>
              <span className="font-bold">{lowGuesses}</span>
            </div>
            <div className="flex justify-between p-2 bg-gray-50 rounded">
              <span className="text-gray-600">זוגות שהוצאת:</span>
              <span className="font-bold text-yellow-600">{bonuses}</span>
            </div>
            <div className="flex justify-between p-2 bg-gray-50 rounded">
              <span className="text-gray-600">אחוז הצלחה:</span>
              <span className="font-bold text-green-600">100%</span>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-8 rounded-xl shadow-xl transition-all transform hover:scale-105 text-lg"
        >
          סגור וחזור למשחק
        </button>
      </div>
    </div>
  );
};

export default VictorySummary;
