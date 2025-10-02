export interface Card {
  value: string;
  suit: string;
  numValue: number;
}

export interface Player {
  id: string;
  playerId: string;
  socketId: string;
}

export interface GameState {
  deck: Card[];
  currentCardIndex: number;
  players: Player[];
}

export interface Room {
  id: string;
  players: Player[];
  gameState: GameState;
  createdAt: Date;
}

export interface JoinRoomData {
  roomId: string;
  playerId: string;
}

export interface MakeGuessData {
  roomId: string;
  guess: "high" | "low";
}

export interface WebRTCSignalData {
  roomId: string;
  signal: any;
  from?: string;
}

export interface GuessResult {
  success: boolean;
  message: string;
  isCorrect: boolean;
  nextCard?: Card;
}
