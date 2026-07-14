import { Server } from "socket.io";

// roomId -> notes
const roomNotes = new Map<string, string>();

const roomUsers = new Map<
  string,
  {
    socketId: string;
    username: string;
  }[]
>();

const roomChats = new Map<
  string,
  {
    username: string;
    message: string;
  }[]
>();

export default function registerSocketHandlers(io: Server) {
  io.on("connection", (socket) => {
    console.log(`User Connected: ${socket.id}`);

    socket.on(
      "join-room",
      ({ roomId, username }: { roomId: string; username: string }) => {
        socket.join(roomId);

        const users = roomUsers.get(roomId) || [];

        users.push({
          socketId: socket.id,
          username,
        });

        roomUsers.set(roomId, users);

        io.to(roomId).emit(
          "active-users",
          users.map((user) => user.username)
        );
        console.log(`${username} joined ${roomId}`);

        // Send existing notes to the newly joined user
        socket.emit("notes-update", roomNotes.get(roomId) || "");
        socket.emit("chat-history", roomChats.get(roomId) || []);
      }
    );

    socket.on(
      "notes-update",
      ({ roomId, content }: { roomId: string; content: string }) => {
        // Save latest notes
        roomNotes.set(roomId, content);

        // Broadcast to everyone in the room (including sender)
        io.to(roomId).emit("notes-update", content);
      }
    );

    socket.on(
      "chat-message",
      ({
        roomId,
        username,
        message,
      }: {
        roomId: string;
        username: string;
        message: string;
      }) => {
        const chats = roomChats.get(roomId) || [];

        chats.push({
          username,
          message,
        });

        roomChats.set(roomId, chats);

        io.to(roomId).emit("chat-history", chats);
      }
    );

    socket.on(
      "typing-start",
      ({ roomId, username }: { roomId: string; username: string }) => {
        socket.to(roomId).emit("typing-start", username);
      }
    );

    socket.on("typing-stop", ({ roomId }: { roomId: string }) => {
      socket.to(roomId).emit("typing-stop");
    });

    socket.on(
      "cursor-move",
      ({
        roomId,
        username,
        x,
        y,
      }: {
        roomId: string;
        username: string;
        x: number;
        y: number;
      }) => {
        socket.to(roomId).emit("cursor-move", {
          username,
          x,
          y,
        });
      }
    );

    socket.on("disconnect", () => {
      for (const [roomId, users] of roomUsers.entries()) {
        const updatedUsers = users.filter(
          (user) => user.socketId !== socket.id
        );

        roomUsers.set(roomId, updatedUsers);

        io.to(roomId).emit(
          "active-users",
          updatedUsers.map((user) => user.username)
        );
      }

      console.log(`User Disconnected: ${socket.id}`);
    });
  });
}