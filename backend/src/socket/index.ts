import { Server } from "socket.io";

// roomId -> notes
const roomNotes = new Map<string, string>();

export default function registerSocketHandlers(io: Server) {
  io.on("connection", (socket) => {
    console.log(`User Connected: ${socket.id}`);

    socket.on(
      "join-room",
      ({ roomId, username }: { roomId: string; username: string }) => {
        socket.join(roomId);

        console.log(`${username} joined ${roomId}`);

        // Send existing notes to the newly joined user
        socket.emit("notes-update", roomNotes.get(roomId) || "");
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

    socket.on("disconnect", () => {
      console.log(`User Disconnected: ${socket.id}`);
    });
  });
}