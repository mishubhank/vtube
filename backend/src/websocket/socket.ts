import { WebSocketServer, WebSocket } from "ws";

const rooms = new Map<string, Set<WebSocket>>();
const userMap = new Map<WebSocket, { username: string; roomId: string }>();

export function setupRoom(wss: WebSocketServer) {
  wss.on("connection", (ws: WebSocket) => {
    console.log("🔌 New connection established");

    ws.on("message", (msg: string) => {
      try {
        const data = JSON.parse(msg.toString());
        console.log("📩 Received:", data);

        // Handle join event
        if (data.type === "join") {
          const { roomId, username } = data;

          if (!rooms.has(roomId)) rooms.set(roomId, new Set());
          rooms.get(roomId)!.add(ws);
          userMap.set(ws, { username, roomId });

          console.log(`👤 ${username} joined room ${roomId}`);

          // Send updated user list to everyone in the room
          const usersInRoom = [...(rooms.get(roomId) || [])]
            .map((client) => userMap.get(client)?.username)
            .filter(Boolean);

          Broadcast(roomId, {
            type: "roomUpdate",
            users: usersInRoom,
          });
        }
      } catch (err) {
        console.error("❌ Error parsing message:", err);
      }
    });

    ws.on("close", () => {
      const user = userMap.get(ws);
      if (user) {
        const { roomId, username } = user;
        userMap.delete(ws);
        rooms.get(roomId)?.delete(ws);

        console.log(`👋 ${username} left room ${roomId}`);

        const usersInRoom = [...(rooms.get(roomId) || [])]
          .map((client) => userMap.get(client)?.username)
          .filter(Boolean);

        Broadcast(roomId, {
          type: "roomUpdate",
          users: usersInRoom,
        });
      }
    });
  });
}

export function Broadcast(roomId: string, msg: any) {
  const room = rooms.get(roomId);
  if (!room) return;

  for (const client of room) {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(msg));
    }
  }
}
export { rooms };
