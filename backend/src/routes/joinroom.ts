import express from "express";
const router = express.Router();
import { Broadcast, rooms } from "../websocket/socket";
import { PrismaClient } from "@prisma/client";
const prima = new PrismaClient();
import { verifyToken } from "../utils/jsonwebtoken";

router.post("/", async (req: any, res: any) => {
  const { roomId } = req.body;
  console.log("roomid", roomId);
  try {
    const room = await prima.room.findUnique({
      where: {
        roomId: roomId,
      },
    });
    if (!room) {
      return res.status(404).json({ msg: "No such room found" });
    }
    //const username = req.body.id;
    const token = req.headers;
    const decoded = verifyToken(req.headers.authorization.split(" ")[1]);
    console.log("decodeed ", decoded);
    const user = await prima.user.findUnique({
      where: { id: decoded?.id },
    });

    if (!decoded) {
      return res.status(401).json({ msg: "unauthorized" });
    }

    const enterRoom = await prima.room.update({
      where: { roomId: roomId },
      data: {
        users: {
          connect: { id: decoded.id },
        },
      },
    });

    if (!enterRoom) {
      return res.status(500).json({ msg: "faild to join room " });
    }

    Broadcast(roomId, {
      type: `new user joined${user?.name} `,
    });
    return res.status(200).json({ msg: "joined room successfully", enterRoom });
  } catch {
    return res.status(500).json({ msg: "error joining room " });
  }
});
export default router;
