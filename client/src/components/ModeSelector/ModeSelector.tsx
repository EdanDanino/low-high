import React from "react";
import { DollarSign, Users, Zap } from "lucide-react";
import { GameMode } from "../types/game.types";

interface ModeSelectorProps {
  onSelectMode: (mode: GameMode) => void;
}

const ModeSelector: React.FC<ModeSelectorProps> = ({ onSelectMode }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl p-8 max-w-2xl w-full mx-4 shadow-2xl">
        <h2 className="text-4xl font-bold text-center mb-8 text-blue-900">
          בחר מצב משחק
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            onClick={() => onSelectMode("solo")}
            className="bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white p-6 rounded-2xl shadow-xl transition-all transform hover:scale-105 flex flex-col items-center gap-3"
          >
            <DollarSign className="w-16 h-16" />
            <h3 className="text-xl font-bold">סולו</h3>
            <p className="text-sm text-blue-100">משחק רגיל עם כסף</p>
          </button>

          <button
            onClick={() => onSelectMode("training")}
            className="bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-6 rounded-2xl shadow-xl transition-all transform hover:scale-105 flex flex-col items-center gap-3"
          >
            <Zap className="w-16 h-16" />
            <h3 className="text-xl font-bold">אימון</h3>
            <p className="text-sm text-green-100">תרגול ללא סיכון</p>
          </button>

          <button
            onClick={() => onSelectMode("multiplayer")}
            className="bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white p-6 rounded-2xl shadow-xl transition-all transform hover:scale-105 flex flex-col items-center gap-3"
          >
            <Users className="w-16 h-16" />
            <h3 className="text-xl font-bold">מולטיפלייר</h3>
            <p className="text-sm text-purple-100">שחק עם חברים</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModeSelector;
