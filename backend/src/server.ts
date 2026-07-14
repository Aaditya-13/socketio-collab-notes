import http from "http";
import { Server } from "socket.io";
import app from "./app";
import registerSocketHandlers from "./socket";

const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

registerSocketHandlers(io);

export default httpServer;