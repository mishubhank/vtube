import express from "express";

export const app = express();
const PORT = 3000;
app.use(express.json());
import { Router } from "express";
import http from "http";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
import room from "./routes/room";
import { setupRoom } from "./websocket/socket";
//import WebSocket = require("ws");
import { WebSocketServer } from "ws";
import joinroom from "./routes/joinroom";
//const prisa = new PrismaClien.sjt();
import createUser from "./routes/createUser";
const server = http.createServer(app);
import { rooms } from "./websocket/socket";
const websocketserver = new WebSocketServer({ server });
import cors from "cors";
setupRoom(websocketserver);
app.use(
  cors({
    origin: "*",
  })
);
app.use("/create-room", room);
app.use("/join-room", joinroom);
app.use("/create-user", createUser);

const roomId = 4;
//import { rooms } from "../socketStore";
console.log("rooms currently: ", Array.from(rooms.keys()));

const rox = rooms.get(roomId.toString());
if (!rox) {
  console.log(`Room ${roomId} not found`);
} else {
  console.log(`Clients in room ${roomId}:`);
  for (const client of rox.clients) {
    console.log(client); // or log some property if available
  }
}

server.listen(PORT, () => {
  console.log("server listening on port 3000");
});
