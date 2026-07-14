import { useEffect, useState, useRef } from "react";
import { socket } from "../socket/socket";

function Home() {
  const [username, setUsername] = useState("");
  const [roomId, setRoomId] = useState("");
  const [joined, setJoined] = useState(false);
  const [notes, setNotes] = useState("");
  const debounceRef = useRef<number | null>(null);

  useEffect(() => {
    socket.on("notes-update", (content: string) => {
      setNotes(content);
    });

    return () => {
      socket.off("notes-update");
    };
  }, []);

  const joinRoom = () => {
    if (!username || !roomId) return;

    socket.connect();

    socket.emit("join-room", {
      username,
      roomId,
    });

    setJoined(true);
  };

  const handleNotesChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const value = e.target.value;

    setNotes(value);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = window.setTimeout(() => {
      socket.emit("notes-update", {
        roomId,
        content: value,
      });
    }, 300);
  };

  if (!joined) {
    return (
      <div style={{ padding: "2rem" }}>
        <h1>Realtime Collaborative Notes</h1>

        <input
          placeholder="Display Name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <br />
        <br />

        <input
          placeholder="Room ID"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
        />

        <br />
        <br />

        <button onClick={joinRoom}>
          Join Room
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>user : {username}</h1>
      <h2>Room: {roomId}</h2>

      <textarea
        rows={15}
        cols={70}
        value={notes}
        onChange={handleNotesChange}
      />
    </div>
  );
}

export default Home;