import express, { Express, Request, Response } from "express";
import { createServer } from "http";
import { Server, Socket } from "socket.io";
import cors from "cors";
import {
  JoinRoomData,
  MakeGuessData,
  WebRTCSignalData,
} from "./types/GameTypes";
import { gameController } from "./controllers/gameController";

const app: Express = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Create HTTP server
const server = createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// Health check endpoint
app.get("/health", (req: Request, res: Response) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Socket.IO connection handling
io.on("connection", (socket: Socket) => {
  console.log("New client connected:", socket.id);

  // Join room
  socket.on("join-room", (data: JoinRoomData) => {
    gameController.handleJoinRoom(socket, data);
  });

  // Make guess
  socket.on("make-guess", (data: MakeGuessData) => {
    gameController.handleMakeGuess(socket, data);
  });

  // Reset game
  socket.on("reset-game", (roomId: string) => {
    gameController.handleResetGame(socket, roomId);
  });

  // WebRTC signaling
  socket.on("webrtc-signal", (data: WebRTCSignalData) => {
    socket.to(data.roomId).emit("webrtc-signal", {
      signal: data.signal,
      from: socket.id,
    });
  });

  // WebRTC offer
  socket.on("webrtc-offer", (data: WebRTCSignalData) => {
    socket.to(data.roomId).emit("webrtc-offer", {
      signal: data.signal,
      from: socket.id,
    });
  });

  // WebRTC answer
  socket.on("webrtc-answer", (data: WebRTCSignalData) => {
    socket.to(data.roomId).emit("webrtc-answer", {
      signal: data.signal,
      from: socket.id,
    });
  });

  // ICE candidate
  socket.on("ice-candidate", (data: WebRTCSignalData) => {
    socket.to(data.roomId).emit("ice-candidate", {
      signal: data.signal,
      from: socket.id,
    });
  });

  // Disconnect
  socket.on("disconnect", () => {
    gameController.handleDisconnect(socket);
  });
});

// Start server
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📡 Socket.IO server ready`);
  console.log(`🎮 Game server initialized`);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM signal received: closing HTTP server");
  server.close(() => {
    console.log("HTTP server closed");
    process.exit(0);
  });
});
