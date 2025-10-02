import { Room, GameState, Player } from "../types/GameTypes";
import { createDeck, shuffleDeck } from "../utils/deckUtils";

class RoomService {
  private rooms: Map<string, Room> = new Map();

  createRoom(roomId: string): Room {
    const room: Room = {
      id: roomId,
      players: [],
      gameState: {
        deck: shuffleDeck(createDeck()),
        currentCardIndex: 0,
        players: [],
      },
      createdAt: new Date(),
    };

    this.rooms.set(roomId, room);
    return room;
  }

  getRoom(roomId: string): Room | undefined {
    return this.rooms.get(roomId);
  }

  getRoomOrCreate(roomId: string): Room {
    let room = this.getRoom(roomId);
    if (!room) {
      room = this.createRoom(roomId);
    }
    return room;
  }

  addPlayerToRoom(roomId: string, player: Player): Room {
    const room = this.getRoomOrCreate(roomId);

    // Check if player already exists
    const existingPlayer = room.players.find((p) => p.id === player.id);
    if (!existingPlayer) {
      room.players.push(player);
      room.gameState.players.push(player);
    }

    return room;
  }

  removePlayerFromRoom(roomId: string, socketId: string): Room | null {
    const room = this.getRoom(roomId);
    if (!room) return null;

    room.players = room.players.filter((p) => p.socketId !== socketId);
    room.gameState.players = room.gameState.players.filter(
      (p) => p.socketId !== socketId
    );

    // Delete room if empty
    if (room.players.length === 0) {
      this.rooms.delete(roomId);
      return null;
    }

    return room;
  }

  removePlayerFromAllRooms(socketId: string): void {
    this.rooms.forEach((room, roomId) => {
      this.removePlayerFromRoom(roomId, socketId);
    });
  }

  getAllRooms(): Room[] {
    return Array.from(this.rooms.values());
  }

  getRoomCount(): number {
    return this.rooms.size;
  }

  resetRoomDeck(roomId: string): void {
    const room = this.getRoom(roomId);
    if (room) {
      room.gameState.deck = shuffleDeck(createDeck());
      room.gameState.currentCardIndex = 0;
    }
  }
}

export const roomService = new RoomService();
