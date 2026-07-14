# Socket.IO Collaborative Notes

A minimal collaborative notes application built to learn the **fundamentals** of **Socket.IO** and realtime communication.

> **Note:** This is a **learning project** intended to understand realtime application architecture. It is not designed as a production-ready application.

## Tech Stack

**Frontend**

* React
* TypeScript
* Vite
* Socket.IO Client

**Backend**

* Node.js
* Express
* TypeScript
* Socket.IO

## Features

* Socket.IO client/server connection
* Room-based collaboration
* Shared realtime notes
* Active users (presence)
* Typing indicator
* Room chat
* Live cursor sharing
* Debounced note synchronization
* Throttled cursor updates

## Socket.IO Concepts Covered

* Connection lifecycle
* `io` vs `socket`
* `emit()` / `on()`
* Rooms (`socket.join()`)
* Broadcasting (`io.to(room).emit()`)
* Shared in-memory state
* Presence tracking
* Persistent vs transient events
* Debouncing and throttling

## Project Structure

```text
socketio-collab-notes/
├── frontend/
└── backend/
```

## Run Locally

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Purpose

The primary objective of this project is to gain hands-on experience with realtime communication patterns used in collaborative applications. The concepts explored here—rooms, event broadcasting, synchronization, presence, chat, typing indicators, and cursor sharing—will serve as the foundation for the upcoming **BoardTalk** project.
