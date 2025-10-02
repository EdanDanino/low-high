import React, { useState } from "react";
import { Users } from "lucide-react";
import { Player } from "../types/game.types";

interface PlayerSetupProps {
  onStart: (players: Player[]) => void;
  onCancel: () => void;
}

const PlayerSetup: React.FC<PlayerSetupProps> = ({ onStart, onCancel }) => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [playerName, setPlayerName] = useState<string>("");

  const addPlayer = () => {
    if (playerName.trim() && players.length < 4) {
      const newPlayer: Player = {
        name: playerName.trim(),
        balance: 1000,
        gamesPlayed: 0,
        wins: 0,
        consecutiveWins: 0,
      };
      setPlayers([...players, newPlayer]);
      setPlayerName("");
    }
  };

  const removePlayer = (index: number) => {
    setPlayers(players.filter((_, i) => i !== index));
  };

  const handleStart = () => {
    if (players.length >= 2) {
      onStart(players);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      addPlayer();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl p-8 max-w-2xl w-full mx-4 shadow-2xl">
        <h2 className="text-3xl font-bold text-center mb-6 text-purple-900">
          <Users className="inline w-10 h-10 mb-2" /> הגדרת שחקנים
        </h2>

        <div className="mb-6">
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="שם השחקן"
              className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none"
              maxLength={15}
            />
            <button
              onClick={addPlayer}
              disabled={!playerName.trim() || players.length >= 4}
              className="bg-purple-500 hover:bg-purple-600 disabled:bg-gray-300 text-white px-6 py-3 rounded-xl font-bold transition-all"
            >
              הוסף
            </button>
          </div>

          <div className="space-y-2">
            {players.map((player, index) => (
              <div
                key={index}
                className="bg-gray-100 p-4 rounded-xl flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <span className="font-semibold text-lg">{player.name}</span>
                </div>
                <button
                  onClick={() => removePlayer(index)}
                  className="text-red-500 hover:text-red-700 font-bold transition-colors"
                >
                  הסר
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center text-sm text-gray-600 mb-4">
          {players.length === 0 && "הוסף לפחות 2 שחקנים כדי להתחיל"}
          {players.length === 1 && "הוסף עוד שחקן אחד לפחות"}
          {players.length >= 2 &&
            players.length < 4 &&
            `${players.length} שחקנים - ניתן להוסיף עד 4`}
          {players.length === 4 && "מקסימום שחקנים הושגה"}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-3 rounded-xl font-bold transition-all"
          >
            ביטול
          </button>
          <button
            onClick={handleStart}
            disabled={players.length < 2}
            className="flex-1 bg-purple-500 hover:bg-purple-600 disabled:bg-gray-300 text-white py-3 rounded-xl font-bold transition-all"
          >
            התחל משחק
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerSetup;
