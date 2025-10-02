import React from "react";
import { Player } from "../types/game.types";

interface MultiplayerBarProps {
  players: Player[];
  currentPlayerIndex: number;
}

const MultiplayerBar: React.FC<MultiplayerBarProps> = ({
  players,
  currentPlayerIndex,
}) => {
  if (players.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl shadow-xl p-4 mb-6">
      <div className="flex gap-4 overflow-x-auto">
        {players.map((player, index) => (
          <div
            key={index}
            className={`
              flex-1 min-w-[200px] p-4 rounded-xl transition-all
              ${
                index === currentPlayerIndex
                  ? "bg-purple-100 border-4 border-purple-500 scale-105"
                  : "bg-gray-100 border-2 border-gray-300"
              }
            `}
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                  index === currentPlayerIndex ? "bg-purple-500" : "bg-gray-400"
                }`}
              >
                {index + 1}
              </div>
              <span className="font-bold text-lg">{player.name}</span>
              {index === currentPlayerIndex && (
                <span className="text-purple-600 text-sm">◀ תורו</span>
              )}
            </div>
            <div className="text-sm space-y-1">
              <div className="flex justify-between">
                <span className="text-gray-600">יתרה:</span>
                <span className="font-bold text-green-600">
                  ₪{player.balance}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">ניצחונות:</span>
                <span className="font-bold">
                  {player.wins}/{player.gamesPlayed}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MultiplayerBar;
