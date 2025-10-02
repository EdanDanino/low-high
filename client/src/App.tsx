import React, { useEffect } from "react";
import { useGameReducer } from "./hooks/useGameReducer";
import {
  createDeck,
  shuffleDeck,
  canGuessHigh,
  canGuessLow,
  getCardHint,
} from "./utils/cardUtils";
import {
  WINNING_MULTIPLIER,
  BONUS_MULTIPLIER,
  MAX_BONUS_BET,
} from "./constants";

// Components
import PlayingCard from "./components/PlayingCard";
import CardHistory from "./components/CardHistory";
import VictorySummary from "./components/VictorySummary";
import ModeSelector from "./components/ModeSelector";
import PlayerSetup from "./components/PlayerSetup";
import GameStats from "./components/GameStats";
import MultiplayerBar from "./components/MultiplayerBar";
import GameHeader from "./components/GameHeader";
import GameActions from "./components/GameActions";

const App: React.FC = () => {
  const [state, dispatch] = useGameReducer();

  useEffect(() => {
    // Initialize deck on mount
    const newDeck = shuffleDeck(createDeck());
    // You can dispatch an action here if needed
  }, []);

  const handleStartGame = () => {
    if (state.gameMode !== "training" && state.currentBet > state.balance) {
      dispatch({
        type: "SET_MESSAGE",
        payload: { message: "❌ אין מספיק כסף להימור!", type: "error" },
      });
      dispatch({ type: "SET_SHAKE", payload: true });
      setTimeout(() => dispatch({ type: "SET_SHAKE", payload: false }), 500);
      return;
    }

    if (state.bonusBet > MAX_BONUS_BET) {
      dispatch({
        type: "SET_MESSAGE",
        payload: {
          message: `❌ הימור הבונוס המקסימלי הוא ${MAX_BONUS_BET}₪`,
          type: "error",
        },
      });
      return;
    }

    const newDeck = shuffleDeck(createDeck());
    const firstCard = newDeck[0];

    dispatch({
      type: "START_GAME",
      payload: { deck: newDeck, firstCard },
    });
  };

  const handleMakeGuess = (guess: "high" | "low") => {
    if (!state.gameActive || state.isAnimating || !state.currentCard) return;

    dispatch({ type: "SET_ANIMATING", payload: true });
    const cardIndex = state.consecutiveWins + 1;
    const nextCard = state.deck[cardIndex];

    setTimeout(() => {
      dispatch({ type: "SHOW_NEXT_CARD", payload: nextCard });
    }, 400);

    setTimeout(() => {
      const isSameCard = nextCard.numValue === state.currentCard!.numValue;

      // Check bonus
      if (isSameCard && state.bonusBet > 0) {
        dispatch({ type: "SET_CELEBRATE", payload: true });
        setTimeout(
          () => dispatch({ type: "SET_CELEBRATE", payload: false }),
          2000
        );

        const bonusWin = state.bonusBet * BONUS_MULTIPLIER;
        dispatch({
          type: "SET_MESSAGE",
          payload: {
            message: `🎉 זוג! זכית ${bonusWin}₪ בבונוס!`,
            type: "success",
          },
        });

        if (state.gameMode !== "training") {
          dispatch({
            type: "UPDATE_BALANCE",
            payload: bonusWin + state.bonusBet,
          });
        }
      }

      // Check guess
      const isCorrect =
        guess === "high"
          ? nextCard.numValue > state.currentCard!.numValue
          : nextCard.numValue < state.currentCard!.numValue;

      if (isCorrect || isSameCard) {
        dispatch({
          type: "CORRECT_GUESS",
          payload: { card: nextCard, guess, bonus: isSameCard },
        });

        const newWins = state.consecutiveWins + 1;
        if (newWins === 5) {
          dispatch({ type: "SET_CELEBRATE", payload: true });
          setTimeout(
            () => dispatch({ type: "SET_CELEBRATE", payload: false }),
            3000
          );

          const winAmount = state.currentBet * WINNING_MULTIPLIER;
          if (state.gameMode !== "training") {
            dispatch({
              type: "UPDATE_BALANCE",
              payload: state.currentBet + winAmount,
            });
          }

          dispatch({ type: "GAME_WON", payload: winAmount });
          setTimeout(() => dispatch({ type: "SHOW_VICTORY_SUMMARY" }), 1500);
        }
      } else {
        dispatch({ type: "SET_SHAKE", payload: true });
        setTimeout(() => dispatch({ type: "SET_SHAKE", payload: false }), 500);
        dispatch({ type: "WRONG_GUESS", payload: { card: nextCard, guess } });
      }

      setTimeout(() => {
        dispatch({ type: "HIDE_NEXT_CARD" });
        dispatch({ type: "SET_ANIMATING", payload: false });
      }, 1500);
    }, 1000);
  };

  if (state.showModeSelector) {
    return (
      <ModeSelector
        onSelectMode={(mode) =>
          dispatch({ type: "SELECT_MODE", payload: mode })
        }
      />
    );
  }

  if (state.showPlayerSetup) {
    return (
      <PlayerSetup
        onStart={(players) =>
          dispatch({ type: "START_MULTIPLAYER", payload: players })
        }
        onCancel={() => dispatch({ type: "SHOW_MODE_SELECTOR" })}
      />
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 p-6"
      dir="rtl"
    >
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        <GameHeader
          gameMode={state.gameMode}
          onChangeMode={() => dispatch({ type: "SHOW_MODE_SELECTOR" })}
        />

        {state.gameMode === "multiplayer" && (
          <MultiplayerBar
            players={state.players}
            currentPlayerIndex={state.currentPlayerIndex}
          />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <GameStats
              balance={state.balance}
              gameMode={state.gameMode}
              currentBet={state.currentBet}
              bonusBet={state.bonusBet}
              consecutiveWins={state.consecutiveWins}
              totalGamesPlayed={state.totalGamesPlayed}
              totalWins={state.totalWins}
              gameActive={state.gameActive}
              onBetChange={(bet) =>
                dispatch({ type: "SET_CURRENT_BET", payload: bet })
              }
              onBonusBetChange={(bet) =>
                dispatch({ type: "SET_BONUS_BET", payload: bet })
              }
            />
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              {state.message && (
                <div
                  className={`
                  p-4 rounded-xl mb-6 text-center font-semibold text-lg transition-all
                  ${
                    state.messageType === "error"
                      ? "bg-red-100 text-red-800 border-r-4 border-red-500"
                      : state.messageType === "success"
                      ? "bg-green-100 text-green-800 border-r-4 border-green-500"
                      : "bg-blue-100 text-blue-800 border-r-4 border-blue-500"
                  }
                `}
                >
                  {state.message}
                </div>
              )}

              <div className="flex justify-center items-center gap-12 mb-8">
                {state.currentCard && (
                  <PlayingCard
                    card={state.currentCard}
                    label="קלף נוכחי"
                    celebrate={state.celebrate}
                    shake={state.shake}
                  />
                )}

                {state.gameActive && (
                  <PlayingCard
                    card={state.showNextCard ? state.nextCard : null}
                    isBack={!state.showNextCard}
                    label="קלף הבא"
                  />
                )}
              </div>

              <CardHistory history={state.cardHistory} />

              <GameActions
                gameActive={state.gameActive}
                currentCard={state.currentCard}
                canGuessHigh={canGuessHigh(state.currentCard)}
                canGuessLow={canGuessLow(state.currentCard)}
                isAnimating={state.isAnimating}
                gameMode={state.gameMode}
                balance={state.balance}
                currentBet={state.currentBet}
                onStartGame={handleStartGame}
                onGuess={handleMakeGuess}
                hint={getCardHint(state.currentCard)}
              />
            </div>
          </div>
        </div>

        <VictorySummary
          isOpen={state.showVictorySummary}
          onClose={() => dispatch({ type: "HIDE_VICTORY_SUMMARY" })}
          cardHistory={state.cardHistory}
          winAmount={(state.currentBet * WINNING_MULTIPLIER).toFixed(0)}
          currentBet={state.currentBet}
        />
      </div>
    </div>
  );
};

export default App;
