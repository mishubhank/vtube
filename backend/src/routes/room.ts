//const express = require("express");

import express from "express";

const router = express.Router();
const { randomUUID } = require("crypto");
///const { PrismaClient } = require("@prisma/client");

import { PrismaClient } from "@prisma/client";
// this is return room id

const prisma = new PrismaClient();
router.post("/", async (req: any, res: any) => {
  const roomId = randomUUID();
  const roomName = req.body.roomName;
  try {
    const newRoom = await prisma.room.create({
      data: {
        roomName: roomName,
      },
    });

    return res.json({
      msg: `room created with name ${roomName} `,
      roomId: newRoom.roomId,
    });
  } catch {
    return res.status(500).json({ msg: "internal server error" });
  }
});

export default router;
