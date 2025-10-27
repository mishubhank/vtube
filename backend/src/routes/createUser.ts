import express from "express";
import { PrismaClient } from "@prisma/client";
const prima = new PrismaClient();
const router = express.Router();
import jwt from "jsonwebtoken";
const { randomUUID } = require("crypto");
import { generateToken } from "../utils/jsonwebtoken";
router.post("/", async (req: any, res: any) => {
  const { name, email } = req.body;
  console.log("name is", name);
  if (!name || !email) {
    return res.status(400).json({ msg: "name and email are required" });
  }
  const id = Math.random() * 1000000;
  const token = generateToken({ id, name, email });

  try {
    const newUser = await prima.user.create({
      data: {
        id: id,
        email: email,
        name: name,
      },
    });
    return res.status(200).json({ msg: "user created", newUser, token });
  } catch {
    res.status(404).json({ msg: "faild to create a user" });
  }
});

export default router;
