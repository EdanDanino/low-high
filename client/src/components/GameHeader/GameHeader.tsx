import React from "react";
import { Users, Zap } from "lucide-react";
import { GameMode } from "@/types/gameType";

interface GameHeaderProps {
  gameMode: GameMode;
  onChangeMode: () => void;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  gameMode,
  onChangeMode,
}) => {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center gap-3 mb-2">
        <h1 className="text-5xl font-bold text-white flex items-center gap-3">
          <span>🃏</span>
          <span>נמוך גבוה</span>
          <span>🃏</span>
        </h1>
        {gameMode === "training" && (
          <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
            <Zap className="w-4 h-4" /> אימון
          </span>
        )}
        {gameMode === "multiplayer" && (
          <span className="bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
            <Users className="w-4 h-4" /> מולטיפלייר
          </span>
        )}
      </div>
      <p className="text-xl text-blue-200">נחש 5 קלפים ברציפות וזכה!</p>

      <button
        onClick={onChangeMode}
        className="mt-2 text-blue-200 hover:text-white underline text-sm transition-colors"
      >
        שנה מצב משחק
      </button>
    </div>
  );
};

export default GameHeader;
