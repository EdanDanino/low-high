import React from "react";
import { CardHistoryItem } from "../types/game.types";
import { SUIT_COLORS } from "../constants";

interface CardHistoryProps {
  history: CardHistoryItem[];
}

const CardHistory: React.FC<CardHistoryProps> = ({ history }) => {
  if (!history || history.length <= 1) return null;

  return (
    <div className="mb-8">
      <h3 className="text-center font-bold text-gray-700 mb-3 flex items-center justify-center gap-2">
        📜 היסטוריית קלפים ({history.length - 1} ניחושים)
      </h3>
      <div className="bg-gray-50 rounded-xl p-4 max-w-4xl mx-auto">
        <div className="flex gap-3 overflow-x-auto pb-2">
          {history.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center min-w-[100px] relative"
            >
              {/* Card */}
              <div
                className={`
                w-20 h-28 rounded-lg shadow-md flex flex-col items-center justify-center
                ${
                  item.result === "correct"
                    ? "bg-white border-2 border-green-500"
                    : item.result === "wrong"
                    ? "bg-white border-2 border-red-500"
                    : "bg-white border-2 border-gray-300"
                }
                ${item.bonus ? "ring-4 ring-yellow-300" : ""}
              `}
              >
                <div
                  className={`text-3xl font-bold ${
                    SUIT_COLORS[item.card.suit]
                  }`}
                >
                  {item.card.value}
                </div>
                <div className={`text-2xl ${SUIT_COLORS[item.card.suit]}`}>
                  {item.card.suit}
                </div>
              </div>
              "{/* Position & Result */}
              <div className="mt-2 text-center">
                {index === 0 ? (
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-bold">
                    התחלה
                  </span>
                ) : (
                  <div className="space-y-1">
                    <div
                      className={`text-xs px-2 py-1 rounded-full font-bold ${
                        item.result === "correct"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.guess === "high" ? "⬆️ גבוה" : "⬇️ נמוך"}
                    </div>
                    {item.bonus && (
                      <div className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full font-bold">
                        🎉 זוג!
                      </div>
                    )}
                    {item.result === "correct" && (
                      <div className="text-xs text-green-600 font-bold">
                        ✓ #{item.position}
                      </div>
                    )}
                    {item.result === "wrong" && (
                      <div className="text-xs text-red-600 font-bold">
                        ✗ נכשל
                      </div>
                    )}
                  </div>
                )}
              </div>
              {/* Arrow between cards - RTL FIXED */}
              {index < history.length - 1 && (
                <div
                  className="absolute text-2xl text-gray-400"
                  style={{ right: "-25px", top: "40px" }}
                >
                  ←
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CardHistory;
