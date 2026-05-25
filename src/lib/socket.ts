import { io, type Socket } from "socket.io-client";

let _socket: Socket | null = null;

export function getSocket(): Socket {
  if (!_socket) {
    _socket = io(window.location.origin, {
      transports: ["websocket", "polling"],
      autoConnect: true,
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: Infinity,
    });

    _socket.on("connect", () => {
      console.log("[socket] connected:", _socket!.id);
    });

    _socket.on("disconnect", (reason) => {
      console.log("[socket] disconnected:", reason);
    });
  }
  return _socket;
}
