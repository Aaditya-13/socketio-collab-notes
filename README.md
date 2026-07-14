# Realtime Collaborative Notes

A minimal collaborative notes application built to learn **Socket.IO** and realtime communication before developing **BoardTalk**, a collaborative whiteboard.

> **Purpose:** This is a learning project, **not** a production-ready application.

---

## Learning Objectives

This project focuses on understanding:

* Socket.IO client and server
* Realtime event-driven communication
* Rooms
* Event broadcasting
* Shared state synchronization
* Connection lifecycle
* Debouncing realtime updates

The concepts learned here will later be reused in **BoardTalk** for collaborative drawing, live cursors, comments, and board synchronization.

---

## Tech Stack

### Frontend

* React
* TypeScript
* Vite
* Socket.IO Client

### Backend

* Node.js
* Express
* TypeScript
* Socket.IO

---

## Features

* Connect clients to a Socket.IO server
* Join collaboration rooms
* Shared realtime notes
* Automatic synchronization across multiple clients
* Debounced note updates for efficient network usage

---

## Project Structure

```text
socketio-collab-notes/

├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── socket/
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── ...
│
└── backend/
    ├── src/
    │   ├── socket/
    │   ├── app.ts
    │   ├── server.ts
    │   └── index.ts
    └── ...
```

---

## Socket.IO Concepts Covered

* Socket connection lifecycle
* `io` vs `socket`
* `emit()` and `on()`
* `socket.join(room)`
* Room-based broadcasting
* Shared in-memory state
* Client synchronization
* Debouncing realtime events

---

## Event Flow

```text
User Action
      │
      ▼
socket.emit(...)
      │
      ▼
Server receives event
      │
      ▼
Update shared state
      │
      ▼
io.to(room).emit(...)
      │
      ▼
Clients receive update
      │
      ▼
React updates the UI
```

---

## Running the Project

### Backend

```bash
cd backend
npm install
npm run dev
```

Runs on:

```
http://localhost:5000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on:

```
http://localhost:5173
```

---

## How to Test

1. Start both the frontend and backend.
2. Open the application in two browser tabs or windows.
3. Join the same room from both clients.
4. Type inside the shared notes area.
5. Verify that changes appear instantly for every client in the room.

---

## Future Improvements

The following features are intentionally excluded to keep the project focused on learning Socket.IO:

* Authentication
* Database
* Persistent storage
* Redis
* Docker
* Deployment
* Rich text editing

Possible future additions:

* Active users
* Typing indicators
* Room chat
* Live cursor sharing
* Throttled cursor updates

---

## Learning Outcome

After completing this project, I gained practical experience with:

* Establishing realtime Socket.IO connections
* Organizing clients using rooms
* Broadcasting events efficiently
* Synchronizing shared state between multiple clients
* Applying debouncing to reduce unnecessary network traffic

These concepts form the realtime collaboration foundation for the upcoming **BoardTalk** project.
