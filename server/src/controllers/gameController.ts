import { Socket } from "socket.io";
import { roomService } from "../services/roomService";
import {
  JoinRoomData,
  Player,
  MakeGuessData,
  GuessResult,
} from "../types/GameTypes";
import { getNextCard } from "../utils/deckUtils";

export class GameController {
  handleJoinRoom(socket: Socket, data: JoinRoomData): void {
    const { roomId, playerId } = data;

    socket.join(roomId);

    const player: Player = {
      id: playerId,
      playerId,
      socketId: socket.id,
    };

    const room = roomService.addPlayerToRoom(roomId, player);

    // Notify all players in room
    socket.to(roomId).emit("player-joined", {
      playerId,
      totalPlayers: room.players.length,
    });

    // Send current game state to the joining player
    socket.emit("game-state", room.gameState);

    console.log(
      `Player ${playerId} joined room ${roomId} (${room.players.length} players)`
    );
  }

  handleMakeGuess(socket: Socket, data: MakeGuessData): GuessResult {
    const { roomId, guess } = data;
    const room = roomService.getRoom(roomId);

    if (!room) {
      return {
        success: false,
        message: "Room not found",
        isCorrect: false,
      };
    }

    const currentIndex = room.gameState.currentCardIndex;
    const nextIndex = currentIndex + 1;

    const currentCard = room.gameState.deck[currentIndex];
    const nextCard = getNextCard(room.gameState.deck, nextIndex);

    if (!nextCard) {
      return {
        success: false,
        message: "No more cards in deck",
        isCorrect: false,
      };
    }

    // Check if guess is correct
    let isCorrect = false;
    if (guess === "high") {
      isCorrect = nextCard.numValue > currentCard.numValue;
    } else {
      isCorrect = nextCard.numValue < currentCard.numValue;
    }

    // Update game state
    room.gameState.currentCardIndex = nextIndex;

    const result: GuessResult = {
      success: true,
      message: isCorrect ? "Correct guess!" : "Wrong guess!",
      isCorrect,
      nextCard,
    };

    // Broadcast result to all players in room
    socket.to(roomId).emit("guess-result", result);
    socket.emit("guess-result", result);

    // Send updated game state
    socket.to(roomId).emit("game-state", room.gameState);
    socket.emit("game-state", room.gameState);

    return result;
  }

  handleResetGame(socket: Socket, roomId: string): void {
    roomService.resetRoomDeck(roomId);
    const room = roomService.getRoom(roomId);

    if (room) {
      socket.to(roomId).emit("game-state", room.gameState);
      socket.emit("game-state", room.gameState);
    }
  }

  handleDisconnect(socket: Socket): void {
    console.log("Client disconnected:", socket.id);

    // Find and remove player from all rooms
    const rooms = roomService.getAllRooms();

    rooms.forEach((room) => {
      const player = room.players.find((p) => p.socketId === socket.id);

      if (player) {
        roomService.removePlayerFromRoom(room.id, socket.id);

        // Notify remaining players
        socket.to(room.id).emit("player-left", {
          playerId: player.playerId,
          socketId: socket.id,
        });
      }
    });
  }
}

export const gameController = new GameController();
