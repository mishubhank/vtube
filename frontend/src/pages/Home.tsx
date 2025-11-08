import React, { useState } from "react";
import { BrowserRouter, useNavigate, Router, Routes } from "react-router-dom";
import axios from "axios";
//import { randomUUID } from "crypto";
import { v4 as uuidv4 } from "uuid";
const Home = () => {
  const [roomName, setRoomName] = useState("");
  const [roomId, setRoomId] = useState("");
  const navigate = useNavigate();

  async function createRoom() {
    const roomId = uuidv4();
    localStorage.setItem("roomId", roomId);
    navigate(`/room/${roomId}`);
  }

  // function joinRoom(e: React.FormEvent) {
  //   e.preventDefault();
  //   if (roomId.trim()) {
  //     localStorage.setItem("roomId", roomId.trim());
  //     navigate(`/room/${roomId.trim()}`);
  //   }
  // }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-8 max-w-md w-full space-y-6">
        <form onSubmit={() => {}} className="space-y-4">
          <div>
            <label
              htmlFor="roomId"
              className="block text-sm font-medium text-gray-700"
            >
              Room ID
            </label>

            <input
              type="text"
              id="roomId"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter room ID"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Join Room
          </button>
        </form>

        <div className="text-center">
          <span className="text-gray-500">or</span>
        </div>

        <button
          onClick={createRoom}
          className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Create New Room
        </button>
      </div>
    </div>
  );
};

export default Home;
