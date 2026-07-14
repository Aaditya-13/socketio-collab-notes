import { useEffect, useState, useRef } from "react";
import { socket } from "../socket/socket";

function Home() {
  const [username, setUsername] = useState("");
  const [roomId, setRoomId] = useState("");
  const [joined, setJoined] = useState(false);
  const [notes, setNotes] = useState("");
  const debounceRef = useRef<number | null>(null);
  const throttleRef = useRef(false);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [activeUsers, setActiveUsers] = useState<string[]>([]);
  const [typingUser, setTypingUser] = useState("");
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<
    {
      username: string;
      message: string;
    }[]
  >([]);
  const [remoteCursor, setRemoteCursor] = useState<{
    username: string;
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    socket.on("notes-update", (content: string) => {
      setNotes(content);
    });

    socket.on("active-users", (users: string[]) => {
      setActiveUsers(users);
    });

    socket.on(
      "chat-history",
      (
        chats: {
          username: string;
          message: string;
        }[]
      ) => {
        setChatHistory(chats);
      }
    );

    socket.on(
      "cursor-move",
      ({
        username,
        x,
        y,
      }: {
        username: string;
        x: number;
        y: number;
      }) => {
        setRemoteCursor({
          username,
          x,
          y,
        });
      }
    );

    socket.on("typing-start", (username: string) => {
      setTypingUser(username);
    });

    socket.on("typing-stop", () => {
      setTypingUser("");
    });

    return () => {
      socket.off("notes-update");
      socket.off("active-users");
      socket.off("typing-start");
      socket.off("typing-stop");
      socket.off("chat-history");
      socket.off("cursor-move");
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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!boardRef.current) return;

    if (throttleRef.current) return;

    throttleRef.current = true;

    const rect = boardRef.current.getBoundingClientRect();

    socket.emit("cursor-move", {
      roomId,
      username,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });

    setTimeout(() => {
      throttleRef.current = false;
    }, 30);
  };

  const handleNotesChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const value = e.target.value;

    setNotes(value);

    socket.emit("typing-start", {
      roomId,
      username,
    });

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = window.setTimeout(() => {
      socket.emit("notes-update", {
        roomId,
        content: value,
      });

      socket.emit("typing-stop", {
        roomId,
      });
    }, 300);
  };

  const sendMessage = () => {
    if (!message.trim()) return;

    socket.emit("chat-message", {
      roomId,
      username,
      message,
    });

    setMessage("");
  };

  if (!joined) {
    return (
      <div
        style={{
          padding: "2rem",
          height: "100vh",
          position: "relative",
        }}
        onMouseMove={handleMouseMove}
      >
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
<div
  ref={boardRef}
  style={{
    padding: "2rem",
    height: "100vh",
    position: "relative",
  }}
  onMouseMove={handleMouseMove}
>
      <h1>user : {username}</h1>
      <h2>Room: {roomId}</h2>

      <h3>Active Users : </h3>
      <ul>
        {activeUsers.map((user) => (
          <p key={user}>{user}</p>
        ))}
      </ul>

      <hr />
      {typingUser && (
        <p>
          {typingUser} is typing...
        </p>
      )}
      <textarea
        rows={15}
        cols={70}
        value={notes}
        onChange={handleNotesChange}
      />

      <hr />

      <h3>Chat</h3>

      <div
        style={{
          border: "1px solid gray",
          padding: "10px",
          height: "200px",
          overflowY: "auto",
          marginBottom: "10px",
        }}
      >
        {chatHistory.map((chat, index) => (
          <p key={index}>
            <strong>{chat.username}:</strong> {chat.message}
          </p>
        ))}
      </div>

      <input
        placeholder="Type a message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>
        Send
      </button>
      {remoteCursor && (
        <div
          style={{
            position: "fixed",
            left: remoteCursor.x,
            top: remoteCursor.y,
            pointerEvents: "none",
            fontWeight: "bold",
            color: "red",
          }}
        >
          🖱️ {remoteCursor.username}
        </div>
      )}
    </div>
  );
}

export default Home;