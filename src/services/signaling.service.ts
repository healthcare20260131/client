import { io, Socket } from "socket.io-client";
import { TokenService } from "./token.service";

let socket: Socket | null = null;

export const SignalingService = {
  async connect(): Promise<Socket> {
    if (socket?.connected) {
      return socket;
    }

    const token = await TokenService.getAccessToken();
    if (!token) {
      throw new Error("Authentication required");
    }

    socket = io(import.meta.env.VITE_SIGNALING_URL, {
      auth: { token },
      transports: ["websocket"],
      autoConnect: true,
    });

    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error("Connection timeout"));
      }, 10000);

      socket!.on("connect", () => {
        clearTimeout(timeout);
        resolve(socket!);
      });

      socket!.on("connect_error", (error) => {
        clearTimeout(timeout);
        reject(error);
      });
    });
  },

  disconnect(): void {
    if (socket) {
      socket.disconnect();
      socket = null;
    }
  },

  getSocket(): Socket | null {
    return socket;
  },

  isConnected(): boolean {
    return socket?.connected ?? false;
  },
};
