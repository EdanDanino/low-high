import { SUIT_COLORS } from "@/constants";
import { Card } from "@/types/gameType";
import React from "react";

interface PlayingCardProps {
  card: Card | null;
  isBack?: boolean;
  label?: string;
  celebrate?: boolean;
  shake?: boolean;
}

const PlayingCard: React.FC<PlayingCardProps> = ({
  card,
  isBack = false,
  label,
  celebrate = false,
  shake = false,
}) => {
  return (
    <div className="flex flex-col items-center gap-2">
      {label && (
        <span className="text-sm text-gray-600 font-semibold">{label}</span>
      )}
      <div
        className={`
          w-40 h-56 rounded-2xl shadow-2xl flex flex-col items-center justify-center
          transition-all duration-500 transform hover:scale-105
          ${celebrate ? "animate-bounce" : ""}
          ${shake ? "animate-shake" : ""}
          ${
            isBack
              ? "bg-gradient-to-br from-blue-900 to-blue-700"
              : "bg-white border-4 border-gray-200"
          }
        `}
      >
        {isBack ? (
          <div className="text-center">
            <div className="text-6xl text-white opacity-30">🃏</div>
            <div className="text-4xl text-white opacity-50 mt-2">?</div>
          </div>
        ) : card ? (
          <div className="text-center">
            <div
              className={`text-7xl font-bold ${
                SUIT_COLORS[card.suit]
              } leading-none`}
            >
              {card.value}
            </div>
            <div className={`text-6xl ${SUIT_COLORS[card.suit]} mt-2`}>
              {card.suit}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default PlayingCard;
